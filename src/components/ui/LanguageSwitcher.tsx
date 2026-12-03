import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '@/context/LanguageContext';

/**
 * Floating language toggle button positioned directly above the background music button
 * in the bottom-right corner, matching the royal crimson & gold aesthetic.
 */
export function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguage();
  const isMalayalam = language === 'ml';

  return (
    <motion.button
      layout
      type="button"
      onClick={toggleLanguage}
      aria-label={isMalayalam ? 'Switch language to English' : 'Switch language to Malayalam'}
      aria-pressed={isMalayalam}
      title={isMalayalam ? 'Switch to English' : 'മലയാളത്തിലേക്ക് മാറ്റുക'}
      initial={{ opacity: 0, scale: 0.8, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.07 }}
      whileTap={{ scale: 0.94 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(230,198,124,0.45)] bg-[linear-gradient(135deg,#4f0408_0%,#7a080e_58%,#3c0306_100%)] text-[var(--color-gold)] shadow-[0_8px_24px_rgba(0,0,0,0.55),0_0_18px_rgba(230,198,124,0.22)] transition-shadow duration-300 hover:border-[rgba(243,215,148,0.75)] hover:shadow-[0_8px_28px_rgba(0,0,0,0.65),0_0_24px_rgba(230,198,124,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-deep)]"
    >
      <AnimatePresence mode="wait" initial={false}>
        {isMalayalam ? (
          <motion.span
            key="en"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.18 }}
            className="font-serif text-[0.95rem] font-semibold tracking-normal leading-none"
          >
            En
          </motion.span>
        ) : (
          <motion.span
            key="ml"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.18 }}
            style={{ fontFamily: 'var(--font-malayalam)' }}
            className="text-[1.1rem] font-semibold leading-none"
          >
            മ
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
