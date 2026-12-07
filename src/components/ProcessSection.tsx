import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Database,
  Lightbulb,
  Rocket,
  Terminal,
} from 'lucide-react';
import { PROCESS_STEPS, ProcessStep } from '../data/portfolioData';

function renderProcessIcon(icon: ProcessStep['icon']) {
  const cls = 'w-5 h-5 text-accent';
  switch (icon) {
    case 'lightbulb':
      return <Lightbulb className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'verified':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
    case 'rocket':
      return <Rocket className={cls} aria-hidden="true" />;
  }
}

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const [litCount, setLitCount] = useState(PROCESS_STEPS.length);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const pathEl = pathRef.current;
    const totalLength = pathEl ? pathEl.getTotalLength() : 1600;
    if (pathEl) {
      pathEl.style.strokeDasharray = String(totalLength);
    }

    let ticking = false;
    const updateProcess = () => {
      ticking = false;
      const section = sectionRef.current;
      if (!section) return;

      const vh = window.innerHeight || 800;
      const rect = section.getBoundingClientRect();
      const start = vh * 0.85;
      const end = -rect.height * 0.25;
      const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);

      if (pathEl) {
        pathEl.style.strokeDashoffset = String(totalLength * (1 - progress));
      }

      if (progress <= 0.05) {
        setLitCount(0);
      } else {
        setLitCount(Math.floor(progress * PROCESS_STEPS.length) + 1);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateProcess);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="processSection"
      className="py-section-lg bg-primary-forest text-on-primary-forest relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-page-margin flex flex-col gap-gutter-xl relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-xl">
            <span className="font-label text-label-sm uppercase text-accent">PROCESS</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-primary-forest text-balance">
              From idea to production, step by step.
            </h2>
            <p className="font-body text-body-md text-primary-soft text-pretty">
              A structured engineering workflow from problem scoping and schema design to
              containerized deployment.
            </p>
          </div>
        </div>

        {/* Winding Path Visual + 6 Milestones */}
        <div className="relative pt-gutter-lg pb-gutter-lg">
          <svg
            className="hidden md:block w-full h-32 mb-gutter-lg"
            viewBox="0 0 1200 140"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              ref={pathRef}
              className="winding-path"
              d="M 40 70 C 180 10, 260 130, 400 70 C 540 10, 660 130, 800 70 C 940 10, 1040 130, 1160 70"
              stroke="#CFF121"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="40" cy="70" r="8" fill="#CFF121" />
            <circle cx="264" cy="70" r="8" fill="#CFF121" />
            <circle cx="488" cy="70" r="8" fill="#CFF121" />
            <circle cx="712" cy="70" r="8" fill="#CFF121" />
            <circle cx="936" cy="70" r="8" fill="#CFF121" />
            <circle cx="1160" cy="70" r="8" fill="#CFF121" />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-gutter-md">
            {PROCESS_STEPS.map((step, idx) => {
              const isLit = idx < litCount;
              return (
                <div
                  key={step.index}
                  className={`reveal-item process-node bg-primary/40 border border-primary-soft/20 rounded-lg p-gutter-md flex flex-col gap-gutter-sm transition-transform duration-state-change hover:-translate-y-1 ${
                    isLit ? 'node-lit' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-label-sm tabular-nums text-accent">
                      {step.index}
                    </span>
                    {renderProcessIcon(step.icon)}
                  </div>
                  <h3 className="font-title text-title-lg text-on-primary-forest">{step.title}</h3>
                  <p className="font-body text-body-sm text-primary-soft">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
