import { MotionConfig } from 'framer-motion';
import { InvitationCover } from '@/components/sections/InvitationCover';
import { useLenis } from '@/hooks/useLenis';

export function App() {
  useLenis();

  const handleOpenInvitation = () => {
    const nextSection = document.getElementById('story');
    if (nextSection) {
      nextSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-dvh w-full bg-[var(--color-bg-deep)]">
        <InvitationCover onOpen={handleOpenInvitation} />

        {/* Remaining section placeholders — content to be added in subsequent steps */}
        <main className="mx-auto w-full max-w-[var(--container-max)] px-[var(--mobile-gutter)] sm:px-8 lg:px-12">
          <section id="story" aria-label="Our Story" />
          <section id="events" aria-label="Events & Schedule" />
          <section id="venue" aria-label="Venue & Travel" />
          <section id="gallery" aria-label="Gallery" />
          <section id="footer" aria-label="Closing Note" />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
