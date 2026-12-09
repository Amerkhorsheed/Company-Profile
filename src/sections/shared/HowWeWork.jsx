import ProcessSteps from "../../components/ProcessSteps/ProcessSteps.jsx";
import SectionHeader from "../../components/SectionHeader/SectionHeader.jsx";
import { process } from "../../content/company.js";

/** The four-step delivery process. */
export default function HowWeWork() {
  return (
    <section className="section" aria-labelledby="process-title">
      <div className="container">
        <SectionHeader id="process-title" kicker="How we work" title="From vision to execution" />
        <ProcessSteps steps={process} />
      </div>
    </section>
  );
}
