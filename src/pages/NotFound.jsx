import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="shell pb-24">
    <div className="flex min-h-[60vh] flex-col items-start justify-end rounded-[2.25rem] p-8 text-tile sm:p-14" style={{ backgroundColor: '#FFE08A' }}>
      <h1 className="text-[clamp(4rem,14vw,12rem)] font-extrabold leading-[0.85] tracking-tight">Not here.</h1>
      <p className="mb-7 mt-6 max-w-md text-lg">This page does not exist, but the catalogue does.</p>
      <Link to="/products" className="btn bg-tile text-white hover:bg-accent">Browse products</Link>
    </div>
  </div>
);

export default NotFound;
