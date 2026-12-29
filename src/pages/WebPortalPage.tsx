import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
import { WebPortalHero } from '../components/WebPortal/WebPortalHero';
import {
  WebPortalContext,
  WebPortalProblem,
  WebPortalScope,
} from '../components/WebPortal/WebPortalContext';
import { WebPortalNavigation } from '../components/WebPortal/WebPortalNavigation';
import { WebPortalResearch } from '../components/WebPortal/WebPortalResearch';
import { WebPortalRole } from '../components/WebPortal/WebPortalRole';
import {
  WebPortalAudit,
  WebPortalDesign,
  WebPortalProcess,
  WebPortalWorkshop,
} from '../components/WebPortal/WebPortalProcess';
import {
  WebPortalEnd,
  WebPortalInProgress,
  WebPortalTakeaways,
} from '../components/WebPortal/WebPortalTakeaways';
import '../components/WebPortal/WebPortal.css';

export function WebPortalPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="webportal-page page-start" tabIndex={-1}>
        <WebPortalHero />
        <WebPortalContext />
        <WebPortalProblem />
        <WebPortalScope />
        <WebPortalRole />
        <WebPortalResearch />
        <WebPortalProcess />
        <WebPortalNavigation />
        <WebPortalAudit />
        <WebPortalWorkshop />
        <WebPortalDesign />
        <WebPortalTakeaways />
        <WebPortalInProgress />
        <WebPortalEnd />
      </main>
      <Footer />
    </>
  );
}
