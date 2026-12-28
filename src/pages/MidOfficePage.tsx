import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
import { MidOfficeHero } from '../components/MidOffice/MidOfficeHero';
import {
  MidOfficeChallenge,
  MidOfficeGoals,
  MidOfficeOverview,
  MidOfficeQuestion,
  MidOfficeTeam,
} from '../components/MidOffice/MidOfficeContext';
import { MidOfficeProcess, MidOfficeScreens } from '../components/MidOffice/MidOfficeDesign';
import { MidOfficeFindings, MidOfficeResearch } from '../components/MidOffice/MidOfficeResearch';
import {
  MidOfficeDemo,
  MidOfficeEnd,
  MidOfficeFinal,
  MidOfficeReflection,
  MidOfficeStatus,
} from '../components/MidOffice/MidOfficeClose';
import '../components/WebPortal/WebPortal.css';
import '../components/MidOffice/MidOffice.css';

export function MidOfficePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="midoffice-page page-start" tabIndex={-1}>
        <MidOfficeHero />
        <MidOfficeOverview />
        <MidOfficeChallenge />
        <MidOfficeGoals />
        <MidOfficeTeam />
        <MidOfficeResearch />
        <MidOfficeFindings />
        <MidOfficeQuestion />
        <MidOfficeProcess />
        <MidOfficeScreens />
        <MidOfficeDemo />
        <MidOfficeFinal />
        <MidOfficeStatus />
        <MidOfficeReflection />
        <MidOfficeEnd />
      </main>
      <Footer />
    </>
  );
}
