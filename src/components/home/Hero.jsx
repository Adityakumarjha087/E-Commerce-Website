import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiArrowRight, FiPause, FiPlay } from 'react-icons/fi';
import { categories, money, shortTitle } from '../../lib/catalog';

const DURATION = 5500;

const Hero = ({ products }) => {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);

  const slides = categories
    .map((category) => ({
      category,
      product: products.find((p) => p.id === category.heroId) ?? products.find((p) => p.category === category.id),
    }))
    .filter((s) => s.product);

  const running = !reduced && !paused && !hovered && slides.length > 1;

  useEffect(() => {
    if (!running) return;
    const t = setTimeout(() => setIndex((i) => (i + 1) % slides.length), DURATION);
    return () => clearTimeout(t);
  }, [running, index, slides.length]);

  const slide = slides[index];

  return (
    <section className="px-2 sm:px-4">
      <motion.div
        className="raised relative overflow-hidden rounded-[2.25rem] text-tile"
        animate={{ backgroundColor: slide?.category.color ?? '#DCFCE7' }}
        initial={false}
        transition={{ duration: 0.7 }}
        onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
      >
        {/* Oversized category name behind the product */}
        <AnimatePresence mode="popLayout">
          {slide && (
            <motion.span
              key={slide.category.id}
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-[0.14em] right-0 select-none whitespace-nowrap font-display text-[23vw] font-extrabold leading-none tracking-tight text-black/[0.06]"
              initial={{ x: 160, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -160, opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
            >
              {slide.category.label}
            </motion.span>
          )}
        </AnimatePresence>

        <div className="relative grid min-h-[min(44rem,calc(100svh-6rem))] grid-cols-1 lg:grid-cols-2">
          <div className="flex flex-col justify-center gap-6 p-6 pt-10 sm:p-10 lg:p-16">
            <h1 className="text-[clamp(3rem,7vw,6.75rem)] font-extrabold leading-[0.92] tracking-tight">
              Pick something you’ll keep.
            </h1>
            <p className="max-w-md text-lg leading-relaxed">
              Clothing, jewellery and electronics in one small catalogue that is easy to browse.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/products" className="btn bg-tile text-white hover:bg-accent">
                Shop everything <FiArrowRight aria-hidden="true" />
              </Link>
              {slide && (
                <Link to={`/products?category=${slide.category.slug}`} className="btn border border-tile/25 text-tile hover:border-tile">
                  {slide.category.label} only
                </Link>
              )}
            </div>
          </div>

          <div className="relative min-h-[22rem] lg:min-h-0">
            <AnimatePresence mode="popLayout">
              {slide && (
                <motion.div
                  key={slide.product.id}
                  className="absolute inset-0"
                  initial={{ opacity: 0, y: 90, rotate: 10, scale: 0.85 }}
                  animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -90, rotate: -10, scale: 0.85 }}
                  transition={{ type: 'spring', stiffness: 90, damping: 17 }}
                >
                  <img src={slide.product.image} alt="" className="h-full w-full object-contain p-8 drop-shadow-2xl lg:p-16 lg:pb-28" />
                </motion.div>
              )}
            </AnimatePresence>
            {slide && (
              <Link
                to={`/products/${slide.product.id}`}
                className="absolute left-4 top-4 flex max-w-[16rem] flex-col rounded-2xl bg-white px-4 py-3 text-sm shadow-lg transition-transform hover:-translate-y-1 lg:left-auto lg:right-8 lg:top-8"
              >
                <span className="line-clamp-1 font-semibold">{shortTitle(slide.product.title)}</span>
                <span className="font-display text-lg font-bold">{money(slide.product.price)}</span>
              </Link>
            )}
          </div>
        </div>

        {slides.length > 1 && (
          <div className="relative flex items-center gap-2 p-4 sm:px-10 lg:absolute lg:bottom-4 lg:right-4 lg:p-4">
            {slides.map((s, i) => (
              <button
                key={s.category.id}
                type="button"
                aria-label={`Show ${s.category.label}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`relative h-16 w-16 overflow-hidden rounded-2xl transition-colors ${i === index ? 'bg-white' : 'bg-white/45 hover:bg-white/70'}`}
              >
                <img src={s.product.image} alt="" className="h-full w-full object-contain p-2.5" />
                {i === index && (
                  <span key={`${index}-${running}`} className={`absolute inset-x-0 bottom-0 h-1 bg-accent ${running ? 'hero-progress' : ''}`} />
                )}
              </button>
            ))}
            {!reduced && (
              <button
                type="button"
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                onClick={() => setPaused((p) => !p)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/60"
              >
                {paused ? <FiPlay aria-hidden="true" /> : <FiPause aria-hidden="true" />}
              </button>
            )}
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default Hero;
