import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';

export function NotFoundPage() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6 py-20 text-center gap-6">
      <p className="text-xs font-mono uppercase tracking-widest text-barn">
        Error 404 // Beyond the Farm Gate
      </p>
      <h1 className="font-display text-4xl sm:text-5xl font-bold text-parchment">
        This Path Leads Beyond Manor Farm
      </h1>
      <p className="text-sm text-parchment/75 max-w-md">
        The landmark or chapter you are looking for has not been inscribed upon the tarred barn wall.
      </p>
      <div className="flex items-center gap-4">
        <Link to="/">
          <Button variant="primary">Return Home</Button>
        </Link>
        <Link to="/explore">
          <Button variant="secondary">Explore 3D Farm</Button>
        </Link>
      </div>
    </div>
  );
}
