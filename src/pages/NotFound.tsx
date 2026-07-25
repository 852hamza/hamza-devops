import { ArrowLeft, SearchX } from 'lucide-react';
import { Link } from 'react-router-dom';

export const NotFound = () => (
  <div className="flex min-h-[70vh] items-center justify-center bg-bg-page px-4 py-20">
    <div className="max-w-xl text-center">
      <SearchX className="mx-auto h-10 w-10 text-accent-500" />
      <div className="mt-5 font-mono text-sm text-accent-500">404 / route not found</div>
      <h1 className="mt-3 font-mono text-3xl font-bold text-neutral-100 md:text-4xl">
        This page does not exist.
      </h1>
      <p className="mt-4 leading-relaxed text-neutral-400">
        The URL may have changed, or the requested project has not been published.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-primary-500 px-5 py-3 font-semibold text-primary-500 hover:bg-primary-500 hover:text-bg-page"
      >
        <ArrowLeft className="h-4 w-4" />
        Return home
      </Link>
    </div>
  </div>
);
