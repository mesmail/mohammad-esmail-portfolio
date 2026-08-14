import { useLocation } from 'react-router-dom';

export default function PageNotFound() {
  const location = useLocation();
  const pageName = location.pathname.substring(1);

  return (
    <div className="flex min-h-screen items-center justify-center bg-ink p-6 text-ink-text">
      <div className="w-full max-w-md text-center">
        <h1 className="font-heading text-7xl font-light text-ink-muted/40">404</h1>
        <div className="mx-auto mt-2 h-0.5 w-16 bg-hairline" />
        <h2 className="mt-6 text-2xl font-medium">Page not found</h2>
        <p className="mt-3 leading-relaxed text-ink-muted">
          The page {pageName ? <span className="font-medium text-ink-text">“{pageName}”</span> : 'you requested'} could not be found.
        </p>
        <div className="pt-8">
          <button
            onClick={() => { window.location.href = '/'; }}
            className="inline-flex items-center gap-2 rounded-lg bg-aqua px-5 py-2.5 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90"
          >
            Go home
          </button>
        </div>
      </div>
    </div>
  );
}
