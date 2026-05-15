import { Link } from 'react-router-dom';

import { Button } from '../components/UI';

export const NotFoundPage = () => (
  <div className="app-shell grid min-h-screen place-items-center px-4 text-center">
    <div>
      <p className="text-sm font-bold uppercase tracking-wide text-teal-600">404</p>
      <h1 className="mt-2 text-4xl font-black">Page not found</h1>
      <p className="mt-3 text-slate-500">The page you are looking for does not exist.</p>
      <Link to="/dashboard" className="mt-6 inline-flex"><Button>Back to Dashboard</Button></Link>
    </div>
  </div>
);
