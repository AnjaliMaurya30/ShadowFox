import { Compass } from 'lucide-react';
import { Link } from 'react-router-dom';
import EmptyState from '../components/ui/EmptyState';

const NotFoundPage = () => (
  <section className="container-shell">
    <EmptyState
      icon={Compass}
      title="This page wandered out of the studio"
      description="The route could not be found, but the rest of the boutique is ready. Head back to the shop or return home."
      action={
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link to="/" className="button-primary">
            Return home
          </Link>
          <Link to="/shop" className="button-secondary">
            Browse shop
          </Link>
        </div>
      }
    />
  </section>
);

export default NotFoundPage;
