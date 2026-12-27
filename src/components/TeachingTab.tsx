import React from 'react';
import { TeachingConfigData, Course } from '../types';
import { ChevronRight, ExternalLink } from 'lucide-react';

interface TeachingTabProps {
  data: TeachingConfigData;
  onSelectCourse?: (course: Course) => void;
  onOpenInspector?: () => void;
}

export const TeachingTab: React.FC<TeachingTabProps> = ({ data, onSelectCourse }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* 01 Teaching Philosophy */}
      <section className="bg-slate-950/80 border-l-2 border-emerald-500/40 border-y border-r border-slate-800/80 rounded-xl p-6 sm:p-8 shadow-xl backdrop-blur-md space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full border-2 border-emerald-400 flex items-center justify-center text-xs font-bold font-mono text-emerald-400 shrink-0">
              01
            </div>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-heading">
              Teaching Philosophy
            </h2>
          </div>
        </div>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-sans">
          {data.teachingStatement}
        </p>
      </section>

      {/* 02 Academic Teaching Experience & Course Lists */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full border-2 border-emerald-400 flex items-center justify-center text-xs font-bold font-mono text-emerald-400 shrink-0">
              02
            </div>
            <h3 className="text-xl font-bold uppercase tracking-tight text-heading">
              Academic Courses & Course Pages
            </h3>
          </div>
        </div>

        <div className="space-y-6">
          {data.experience.map((exp, i) => (
            <div
              key={i}
              className="bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-4 sm:px-6 shadow-xl backdrop-blur-md transition"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div>
                  <h4 className="font-bold text-base sm:text-lg text-heading font-mono">{exp.institution}</h4>
                  <div className="text-emerald-400 text-xs sm:text-sm font-semibold font-mono">{exp.role}</div>
                </div>
                <span className="self-start sm:self-auto text-xs font-semibold font-mono px-3 py-1 bg-slate-800 text-emerald-300 rounded-full border border-slate-700">
                  {exp.years}
                </span>
              </div>

              {exp.courseList?.length ? (
                <ul className="divide-y divide-slate-800">
                  {exp.courseList.map(course => {
                    const name = course.name.match(/^[\p{Script=Han}（）]+(?=\s*[A-Za-z])/u)?.[0] ?? course.name;
                    const term = course.semester?.replace(/（\d+-\d+）$/, '');
                    return (
                      <li key={course.id ?? course.name}>
                        <button
                          type="button"
                          onClick={() => onSelectCourse?.(course)}
                          title="Open Course Page"
                          className="group flex min-h-11 w-full cursor-pointer items-center gap-2 rounded-md py-2.5 text-left hover:bg-emerald-500/10 focus-visible:outline-2 focus-visible:outline-emerald-400 sm:px-2"
                        >
                          <span className="min-w-0 flex-1 text-sm font-semibold text-heading">
                            {course.code && <span className="font-mono text-emerald-300">{course.code}: </span>}
                            {name}
                          </span>
                          {term && <span className="shrink-0 font-mono text-xs text-slate-400">{term}</span>}
                          <ChevronRight size={16} className="shrink-0 text-emerald-400" aria-hidden="true" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="text-sm text-slate-300">{exp.courses}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Office Hours & Student Resources */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Office Hours */}
        {data.officeHours && (
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md space-y-3 font-mono">
            <h3 className="text-base font-bold text-heading flex items-center gap-2 border-b border-slate-800 pb-2 uppercase tracking-tight">
              <i className="fa-solid fa-clock text-emerald-400"></i>
              <span>Office Hours for Students</span>
            </h3>
            <div className="text-xs sm:text-sm text-slate-300 space-y-2">
              <div className="flex items-start gap-2">
                <i className="fa-solid fa-calendar-days text-emerald-400 mt-1"></i>
                <div>
                  <strong className="text-heading">Time: </strong>
                  <span>{data.officeHours.time}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <i className="fa-solid fa-location-dot text-emerald-400 mt-1"></i>
                <div>
                  <strong className="text-heading">Location: </strong>
                  <span>{data.officeHours.location}</span>
                </div>
              </div>
              {data.officeHours.notes && (
                <p className="text-xs text-slate-400 pt-1 italic font-sans">
                  "{data.officeHours.notes}"
                </p>
              )}
            </div>
          </div>
        )}

        {/* Student Resources */}
        {data.studentResources && (
          <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 shadow-xl backdrop-blur-md space-y-3 font-mono">
            <h3 className="text-base font-bold text-heading flex items-center gap-2 border-b border-slate-800 pb-2 uppercase tracking-tight">
              <i className="fa-solid fa-cubes text-emerald-400"></i>
              <span>Interactive Math & Student Tools</span>
            </h3>
            <div className="space-y-2">
              {data.studentResources.map((res, rIdx) => (
                <a
                  key={rIdx}
                  href={res.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 p-2.5 rounded-xl bg-slate-950/70 hover:bg-slate-800/80 border border-slate-800 hover:border-emerald-500/40 text-xs transition group"
                >
                  <div className="flex min-w-0 items-center gap-2.5 pr-4">
                    <i className={`${res.icon || 'fa-solid fa-link'} shrink-0 text-emerald-400 text-sm`}></i>
                    <div className="min-w-0 wrap-anywhere">
                      <div className="font-semibold text-heading group-hover:text-emerald-300 transition">
                        {res.title}
                      </div>
                      <div className="text-[11px] text-slate-400 font-sans">{res.description}</div>
                    </div>
                  </div>
                  <ExternalLink size={14} aria-hidden="true" className="shrink-0 text-slate-500 group-hover:text-emerald-400" />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
