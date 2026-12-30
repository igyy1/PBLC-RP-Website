import { Button, PageHeader } from '../components/ui';

export const NotFound = () => (
  <PageHeader title="404" texture="rosette-7" lede="There is no page at this address. It may have moved, or the link may have a mistake in it.">
    <div className="button-row"><Button to="/">Go to the homepage</Button><Button to="/contact" variant="line">Contact us</Button></div>
  </PageHeader>
);
