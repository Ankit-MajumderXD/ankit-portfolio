// Contact destinations, copied unchanged from the original Contact section.
// Shared by Contact and Footer.
export const EMAIL = "roguefist123@gmail.com";

export const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ankit-majumder-a52818370?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
  },
  {
    label: "GitHub",
    href: "https://github.com/Ankit-MajumderXD",
  },
] as const;

export const INSTAGRAM = {
  label: "Instagram",
  href: "https://www.instagram.com/roguefista",
} as const;

/** The homepage Contact section's links: the shared profiles plus Instagram. */
export const CONTACT_LINKS = [...SOCIAL_LINKS, INSTAGRAM] as const;
