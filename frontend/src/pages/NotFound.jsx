import { Link } from 'react-router-dom';
import { FaHome } from 'react-icons/fa';

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-gray-50">
    <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-6">
      <span className="text-4xl font-bold text-primary">404</span>
    </div>
    <h1 className="text-2xl font-bold text-gray-900 mb-2">Page Not Found</h1>
    <p className="text-gray-500 text-sm mb-8 max-w-sm">
      The page you&apos;re looking for doesn&apos;t exist or has been moved.
    </p>
    <Link
      to="/"
      className="flex items-center gap-2 btn-primary px-6 py-2.5 rounded-lg text-sm"
    >
      <FaHome size={14} />
      Go Back Home
    </Link>
  </div>
);

export default NotFound;
