const EmptyState = ({ icon: Icon, title, children, action }) => (
  <div className="raised flex flex-col items-center rounded-tile bg-surface px-6 py-20 text-center">
    <Icon size={40} aria-hidden="true" />
    <h2 className="mt-5 text-3xl font-bold tracking-tight">{title}</h2>
    <p className="mb-7 mt-2 max-w-sm text-muted">{children}</p>
    {action}
  </div>
);

export default EmptyState;
