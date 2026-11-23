const LoadingSpinner = () => (
  <div className="flex min-h-[50vh] items-center justify-center" role="status">
    <span className="h-10 w-10 animate-spin rounded-full border-4 border-line border-t-accent" />
    <span className="sr-only">Loading</span>
  </div>
);

export default LoadingSpinner;
