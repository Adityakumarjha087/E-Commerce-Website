import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';

// Form on one side, a colour block with a product on the other.
const AuthShell = ({ title, intro, productId, color, children }) => {
  const product = useSelector((s) => s.products.products.find((p) => p.id === productId));
  return (
    <div className="shell pb-24">
      <div className="raised grid overflow-hidden rounded-[2.25rem] border border-line lg:min-h-[40rem] lg:grid-cols-2">
        <div className="flex flex-col justify-center p-6 sm:p-12 lg:p-16">
          <h1 className="text-5xl font-extrabold tracking-tight sm:text-6xl">{title}</h1>
          <div className="mb-8 mt-3 text-muted">{intro}</div>
          {children}
        </div>
        <div className="relative hidden lg:block" style={{ backgroundColor: color }}>
          {product && (
            <motion.img
              src={product.image}
              alt=""
              className="absolute inset-0 h-full w-full object-contain p-20"
              initial={{ opacity: 0, y: 60, rotate: 8 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 80, damping: 15 }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AuthShell;
