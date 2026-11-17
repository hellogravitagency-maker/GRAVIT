import React from 'react';
import { Link } from 'react-router-dom';


// Kinetic statement borrowed from the brand film (the film itself plays in the hero).
// Each word blurs in on its own beat when the line scrolls into view.
const LINES: { words: string[]; tone?: boolean }[] = [
  { words: ['The', 'internet', 'evolved.'] },
  { words: ['Most', 'websites', 'didn’t.'], tone: true },
  { words: ['So', 'we', 'rebuilt', 'them.'] },
];

function Statement() {
  let n = 0;
  return (
    <h2 className="display-hero text-primary max-w-4xl" aria-label="The internet evolved. Most websites didn’t. So we rebuilt them.">
      {LINES.map((l, li) => (
        <span key={li} data-reveal className={`kinetic-line block ${l.tone ? 'text-secondary' : ''}`} aria-hidden="true">
          {l.words.map((w) => (
            <span key={w} className="kinetic-word inline-block" style={{ '--w': n++ } as React.CSSProperties}>
              {w}&nbsp;
            </span>
          ))}
        </span>
      ))}
    </h2>
  );
}

export default function FilmStory() {
  return (
    <section className="px-5 py-20 sm:py-28 md:py-32" aria-label="Why GRAVIT">
      <div className="mx-auto max-w-[1180px]">
        <Statement />
        <p data-reveal className="text-lead mt-6 max-w-xl">
          Design, automation and speed — in one studio. Websites, apps and AI systems built for how people use the internet today.
        </p>
        <div data-reveal className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link to="/contact" className="btn-pill-primary">Start a project</Link>
          <Link to="/work" className="link-chevron">See the work</Link>
        </div>
      </div>
    </section>
  );
}
