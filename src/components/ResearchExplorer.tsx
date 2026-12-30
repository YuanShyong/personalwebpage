import React, { useState } from 'react';
import { ArrowUpRight, FileText, Orbit } from 'lucide-react';
import minimal from '../../research/minimal-submanifolds.js';
import flow from '../../research/mean-curvature-flow.js';
import { FormattedMathText } from './KatexMath';

const topics = [minimal, flow];

export function ResearchExplorer() {
  const [selected, setSelected] = useState(0);

  function navigateTabs(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number;
    switch (event.key) {
      case 'ArrowLeft': next = (index + topics.length - 1) % topics.length; break;
      case 'ArrowRight': next = (index + 1) % topics.length; break;
      case 'Home': next = 0; break;
      case 'End': next = topics.length - 1; break;
      default: return;
    }
    event.preventDefault();
    setSelected(next);
    document.getElementById('tab-' + topics[next].id)?.focus();
  }

  return (
    <section aria-labelledby="explore-heading" className="space-y-4">
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 rounded-full border-2 border-emerald-400 flex items-center justify-center text-xs font-bold font-mono text-emerald-400 shrink-0">
          02
        </div>
        <h3 id="explore-heading" className="text-xl font-bold uppercase tracking-tight text-heading">
          Explore My Research
        </h3>
      </div>

      <div className="rounded-xl border border-slate-800 bg-slate-950/80 shadow-xl backdrop-blur-md">
        <div role="tablist" aria-labelledby="explore-heading" className="grid grid-cols-2 border-b border-slate-800">
          {topics.map((topic, index) => (
            <button
              key={topic.id}
              id={'tab-' + topic.id}
              type="button"
              role="tab"
              aria-selected={selected === index}
              aria-controls={'panel-' + topic.id}
              tabIndex={selected === index ? 0 : -1}
              onClick={() => setSelected(index)}
              onKeyDown={event => navigateTabs(event, index)}
              className="cursor-pointer border-b-2 border-transparent px-2 py-3 text-sm font-semibold text-slate-400 first:rounded-tl-xl last:rounded-tr-xl hover:text-emerald-300 focus-visible:outline-2 focus-visible:outline-emerald-400 aria-selected:border-emerald-400 aria-selected:bg-emerald-500/10 aria-selected:text-emerald-300 sm:text-base"
            >
              {topic.title}
            </button>
          ))}
        </div>
        {topics.map((topic, index) => (
          <div
            key={topic.id}
            id={'panel-' + topic.id}
            role="tabpanel"
            aria-labelledby={'tab-' + topic.id}
            hidden={selected !== index}
            className="divide-y divide-slate-800 px-5 sm:px-8"
          >
            {topic.sections.map(section => (
              <article key={section.question} className="space-y-5 py-6">
                <div className="flex flex-col items-center gap-3 md:flex-row md:gap-6">
                  <div className="flex-1 space-y-2">
                    <h4 className="text-lg font-bold leading-snug text-heading sm:text-xl">{section.question}</h4>
                    <div className="space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {section.introduction.split(/\n\s*\n/).map((para: string, idx: number) => (
                        <p key={idx}>
                          <FormattedMathText text={para.trim()} />
                        </p>
                      ))}
                    </div>
                  </div>
                  {section.figure && (
                    <img src={section.figure.src} alt={section.figure.alt} width="960" height="576"
                      className="w-56 max-w-full md:w-1/3" />
                  )}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {section.links.map(link => {
                    const Icon = link.url.endsWith('.pdf') ? FileText : Orbit;
                    return (
                      <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer"
                        className="flex items-start gap-3 rounded-lg border border-slate-800 bg-slate-900/80 p-4 text-emerald-400 transition hover:border-emerald-400 focus-visible:outline-2 focus-visible:outline-emerald-400">
                        <Icon size={18} className="shrink-0 mt-0.5" aria-hidden="true" />
                        <span className="flex-1">
                          <span className="block text-sm font-semibold text-heading">{link.title}</span>
                          <span className="mt-1 block text-xs text-slate-400">{link.label}</span>
                        </span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
