import { Link } from 'react-router-dom';
import LegalPageLayout from './LegalPageLayout';

// Any address that isn't a page. Kept out of Google so old or mistyped links don't show up there.
export default function NotFound() {
  return (
    <LegalPageLayout title="Page Not Found" path={window.location.pathname} noindex>
      <p>This page doesn't exist. <Link to="/">Go to the home page</Link> to check availability and book a PS5 with GTA VI.</p>
    </LegalPageLayout>
  );
}
