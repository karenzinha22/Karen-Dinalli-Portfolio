import { Navbar } from '../components/Navbar/Navbar';
import { Footer } from '../components/Footer/Footer';
import { Button } from '../components/Button/Button';
import './NotFoundPage.css';

export function NotFoundPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="not-found-page page-start" tabIndex={-1}>
        <div className="page-container not-found-page__inner">
          <p className="not-found-page__eyebrow">404</p>
          <h1 className="not-found-page__heading">This page could not be found.</h1>
          <p className="not-found-page__copy">
            The address may be mistyped, or the page may have moved.
          </p>
          <Button href="/" arrowDirection="right">
            Back to home
          </Button>
        </div>
      </main>
      <Footer />
    </>
  );
}
