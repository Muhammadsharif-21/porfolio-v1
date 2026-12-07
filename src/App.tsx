import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { EducationBentoSection } from './components/EducationBentoSection';
import { FaqSection } from './components/FaqSection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ProcessSection } from './components/ProcessSection';
import { ProjectModal } from './components/ProjectModal';
import { StackSection } from './components/StackSection';
import { WorkSection } from './components/WorkSection';
import { PROJECTS, ProjectKey } from './data/portfolioData';

export default function App() {
  const [activeProjectKey, setActiveProjectKey] = useState<ProjectKey | null>(null);

  const activeProject = activeProjectKey
    ? PROJECTS.find((p) => p.key === activeProjectKey) ?? null
    : null;

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) return;

    let armed = false;
    let observer: IntersectionObserver | null = null;

    const armScrollReveal = () => {
      if (armed) return;
      armed = true;

      const revealTargets = document.querySelectorAll<HTMLElement>('.reveal-item');
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const el = entry.target as HTMLElement;
              const parent = el.parentElement;
              if (parent) {
                const siblings = Array.from(parent.children).filter((c) =>
                  c.classList.contains('reveal-item')
                );
                const idx = siblings.indexOf(el);
                if (idx > 0) {
                  el.style.transitionDelay = `${Math.min(idx * 80, 320)}ms`;
                }
              }
              el.classList.remove('reveal-pending');
              el.classList.add('is-visible');
              observer?.unobserve(el);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );

      revealTargets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top > window.innerHeight) {
          el.classList.add('reveal-pending');
          observer?.observe(el);
        }
      });
    };

    window.addEventListener('scroll', armScrollReveal, { passive: true, once: true });
    return () => {
      window.removeEventListener('scroll', armScrollReveal);
      observer?.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection onSelectProject={setActiveProjectKey} />
        <WorkSection onSelectProject={setActiveProjectKey} />
        <StackSection onSelectProject={setActiveProjectKey} />
        <ProcessSection />
        <AboutSection />
        <EducationBentoSection />
        <FaqSection />
        <ContactFooter />
      </main>
      <ProjectModal project={activeProject} onClose={() => setActiveProjectKey(null)} />
    </div>
  );
}
