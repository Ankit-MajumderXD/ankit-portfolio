#!/usr/bin/env node
// Local-only Sarvam text-to-speech generator.
//
//   node scripts/voiceover/generate.mjs <job.json>         (plan only, no API calls)
//   node scripts/voiceover/generate.mjs <job.json> --run   (calls Sarvam, billed)
//
// Reads SARVAM_API_KEY from .env.local (never from the browser, never
// committed). Writes WAV files to the job's `outputDir` (under the git-ignored
// `out/` folder). The site never calls Sarvam; only this script does.
//
// API (docs.sarvam.ai, checked 2026-11-10): POST https://api.sarvam.ai/text-to-speech
// header `api-subscription-key`; JSON body { text, language_code, model,
// speaker, pace, speech_sample_rate, output_audio_codec, temperature };
// response { request_id, audios: [base64 WAV] }.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const ENDPOINT = "https://api.sarvam.ai/text-to-speech";
const MAX_CHARS = 2500; // per request, bulbul:v4-flash
const ALLOWED_LANGUAGES = new Set(["en-IN", "hi-IN"]);

function fail(message) {
  console.error(`✖ ${message}`);
  process.exit(1);
}

// 1. The key file must exist and must be ignored by git.
const envFile = join(ROOT, ".env.local");
if (!existsSync(envFile)) fail("Missing .env.local. Create it with: SARVAM_API_KEY=your-key");
try {
  execFileSync("git", ["check-ignore", "-q", envFile], { cwd: ROOT });
} catch {
  fail(".env.local is NOT git-ignored. Refusing to run so the key cannot be committed.");
}
process.loadEnvFile(envFile); // Node ≥ 21.7, no extra dependency
const apiKey = process.env.SARVAM_API_KEY?.trim();
if (!apiKey) fail("SARVAM_API_KEY is empty in .env.local.");

// 2. Load and validate the job file.
const jobPath = process.argv[2];
if (!jobPath) fail("Usage: node scripts/voiceover/generate.mjs <job.json> [--run]");
const job = JSON.parse(readFileSync(resolve(ROOT, jobPath), "utf8"));
const outDir = resolve(ROOT, job.outputDir);
if (!outDir.startsWith(join(ROOT, "out") + "/")) fail("outputDir must be inside the git-ignored out/ folder.");

for (const clip of job.clips) {
  const text = job.texts[clip.text];
  if (!text) fail(`Clip ${clip.file}: unknown text "${clip.text}".`);
  if (text.length > MAX_CHARS) fail(`Clip ${clip.file}: text is ${text.length} chars (max ${MAX_CHARS}).`);
  if (!ALLOWED_LANGUAGES.has(clip.language)) fail(`Clip ${clip.file}: language must be en-IN or hi-IN.`);
}

// 3. Plan only, unless explicitly told to call the API (each call is billed).
if (!process.argv.includes("--run")) {
  console.log(`Plan (${job.defaults.model}, pace ${job.defaults.pace}, ${job.defaults.sampleRate} Hz) → ${outDir}`);
  for (const clip of job.clips) {
    console.log(`  ${clip.file}  ${clip.speaker}  ${clip.language}  "${clip.text}" (${job.texts[clip.text].length} chars)`);
  }
  console.log("\nNo API calls made. Re-run with --run to generate.");
  process.exit(0);
}

// 4. Generate each clip.
mkdirSync(outDir, { recursive: true });
const manifest = [];
for (const clip of job.clips) {
  const body = {
    text: job.texts[clip.text],
    language_code: clip.language,
    model: job.defaults.model,
    speaker: clip.speaker,
    pace: clip.pace ?? job.defaults.pace,
    temperature: job.defaults.temperature,
    speech_sample_rate: job.defaults.sampleRate,
    output_audio_codec: "wav",
  };
  process.stdout.write(`→ ${clip.file} (${clip.speaker}, ${clip.language}) … `);
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "api-subscription-key": apiKey, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok || !Array.isArray(data.audios) || !data.audios[0]) {
    // Never print request headers (they contain the key).
    console.log(`failed (HTTP ${response.status}: ${data?.error?.message ?? "no audio returned"})`);
    manifest.push({ ...clip, ok: false, status: response.status, error: data?.error?.message ?? null });
    continue;
  }
  const audio = Buffer.from(data.audios[0], "base64");
  writeFileSync(join(outDir, clip.file), audio);
  console.log(`ok (${(audio.length / 1024).toFixed(0)} KB)`);
  manifest.push({ ...clip, ok: true, bytes: audio.length, requestId: data.request_id ?? null });
}

writeFileSync(join(outDir, "manifest.json"), JSON.stringify({ model: job.defaults.model, clips: manifest }, null, 2));
console.log(`\nDone. ${manifest.filter((c) => c.ok).length}/${manifest.length} clips in ${outDir}`);
