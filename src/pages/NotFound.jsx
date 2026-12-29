import { Link, useNavigate } from 'react-router';

const buttonClass =
  'inline-flex h-9 items-center justify-center whitespace-nowrap rounded-md px-4 py-2 text-sm font-medium transition-colors';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 py-24 text-center">
      <p className="text-6xl font-semibold tracking-tight">404</p>
      <p className="text-muted-foreground">The page you are looking for does not exist.</p>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className={`${buttonClass} border border-input bg-transparent shadow-sm hover:bg-accent hover:text-accent-foreground`}
        >
          Go back
        </button>
        <Link to="/" className={`${buttonClass} bg-primary text-primary-foreground shadow hover:bg-primary/90`}>
          Start over
        </Link>
      </div>
    </div>
  );
}
