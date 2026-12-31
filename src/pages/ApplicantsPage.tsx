import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
import { ApplicantsHero } from '../components/Applicants/ApplicantsHero';
import { ApplicantsProduct } from '../components/Applicants/ApplicantsProduct';
import { ApplicantsProblem } from '../components/Applicants/ApplicantsProblem';
import { ApplicantsRole } from '../components/Applicants/ApplicantsRole';
import { ApplicantsEvidence } from '../components/Applicants/ApplicantsEvidence';
import { ApplicantsOpportunity } from '../components/Applicants/ApplicantsOpportunity';
import { ApplicantsApproaches } from '../components/Applicants/ApplicantsApproaches';
import { ApplicantsSolution } from '../components/Applicants/ApplicantsSolution';
import { ApplicantsDesignSystem } from '../components/Applicants/ApplicantsDesignSystem';
import { ApplicantsImpact } from '../components/Applicants/ApplicantsImpact';
import { ApplicantsClose } from '../components/Applicants/ApplicantsClose';
import '../components/Applicants/Applicants.css';

export function ApplicantsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="applicants-page page-start" tabIndex={-1}>
        <ApplicantsHero />
        <ApplicantsProduct />
        <ApplicantsProblem />
        <ApplicantsRole />
        <ApplicantsEvidence />
        <ApplicantsOpportunity />
        <ApplicantsApproaches />
        <ApplicantsSolution />
        <ApplicantsDesignSystem />
        <ApplicantsImpact />
        <ApplicantsClose />
      </main>
      <Footer />
    </>
  );
}
