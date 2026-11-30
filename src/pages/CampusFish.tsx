import CaseStudyLayout from "../components/case-study/CaseStudyLayout";
import Hero from "../components/campusfish/Hero";
import Recognition from "../components/campusfish/Recognition";
import Problem from "../components/campusfish/Problem";
import Solution from "../components/campusfish/Solution";
import Product from "../components/campusfish/Product";
import Architecture from "../components/campusfish/Architecture";
import TechStack from "../components/campusfish/TechStack";
import Workflow from "../components/campusfish/Workflow";
import Decisions from "../components/campusfish/Decisions";
import Status from "../components/campusfish/Status";
import Roadmap from "../components/campusfish/Roadmap";
import FooterCTA from "../components/campusfish/FooterCTA";

export default function CampusFish() {
  return (
    <CaseStudyLayout projectId="campus-fish">
      <Hero />
      <Recognition />
      <Problem />
      <Solution />
      <Product />
      <Architecture />
      <TechStack />
      <Workflow />
      <Decisions />
      <Status />
      <Roadmap />
      <FooterCTA />
    </CaseStudyLayout>
  );
}
