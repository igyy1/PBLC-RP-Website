import { Button, Wordmark } from '../components/ui';

/** Shown if a page throws while rendering. Deliberately independent of the main layout. */
export const ErrorPage = () => (
  <main className="wrap error-page">
    <Wordmark />
    <h1>This page could not be displayed.</h1>
    <p>Something went wrong while loading it. Reloading usually fixes the problem.</p>
    <div className="button-row"><Button icon="arrow" onClick={() => location.reload()}>Reload the page</Button></div>
  </main>
);
