import CaseStudyLayout from "../components/case-study/CaseStudyLayout";
import Hero from "../components/pehchaan/Hero";
import Recognition from "../components/pehchaan/Recognition";
import Problem from "../components/pehchaan/Problem";
import Solution from "../components/pehchaan/Solution";
import Product from "../components/pehchaan/Product";
import HowItWorks from "../components/pehchaan/HowItWorks";
import TechStack from "../components/pehchaan/TechStack";
import Status from "../components/pehchaan/Status";
import FooterCTA from "../components/pehchaan/FooterCTA";

export default function Pehchaan() {
  return (
    <CaseStudyLayout projectId="pehchaan">
      <Hero />
      <Recognition />
      <Problem />
      <Solution />
      <Product />
      <HowItWorks />
      <TechStack />
      <Status />
      <FooterCTA />
    </CaseStudyLayout>
  );
}
