import React from 'react';
import { ContactConfig } from '../types';

interface ContactTabProps {
  contact: ContactConfig;
}

export const ContactTab: React.FC<ContactTabProps> = ({ contact }) => {
  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      <section className="bg-slate-950/80 border-l-2 border-emerald-500/40 border-y border-r border-slate-800/80 rounded-xl p-6 sm:p-8 shadow-xl backdrop-blur-md space-y-6">
        <div className="border-b border-slate-800/80 pb-4">
          <h2 className="font-serif font-semibold text-2xl sm:text-3xl tracking-tight text-heading">
            Contact &amp; Location Details
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
              <div className="text-xs text-emerald-400 font-sans font-semibold">
                Affiliation &amp; Department
              </div>
              <div className="font-semibold text-heading text-base">
                {contact.affiliation}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
              <div className="text-xs text-emerald-400 font-sans font-semibold">
                Primary Email
              </div>
              <div>
                <span className="font-medium text-emerald-300 text-sm sm:text-base font-mono break-words">{contact.primaryEmail}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
              <div className="text-xs text-emerald-400 font-sans font-semibold">
                Permanent Email
              </div>
              <div>
                <span className="font-medium text-emerald-300 text-sm sm:text-base font-mono break-words">{contact.permanentEmail}</span>
              </div>
            </div>
          </div>

          <div className="space-y-4 text-xs sm:text-sm text-slate-300">
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2">
              <div className="text-xs text-emerald-400 font-sans font-semibold">
                Campus Location &amp; Address
              </div>
              <div className="flex items-start gap-2.5">
                <i className="fa-solid fa-map-location-dot text-emerald-400 text-lg mt-0.5"></i>
                <div className="leading-relaxed font-medium text-slate-200">
                  {contact.address}
                </div>
              </div>
              {contact.office && (
                <div className="text-xs text-slate-400 pt-1 border-t border-slate-800/80 font-sans">
                  Office: <span className="text-slate-200 font-medium">{contact.office}</span>
                </div>
              )}
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border-l-2 border-l-emerald-400 border border-slate-800 text-slate-200 text-xs sm:text-sm leading-relaxed space-y-2">
              <div className="font-serif font-semibold text-base text-heading flex items-center gap-1.5">
                <i className="fa-solid fa-circle-info text-emerald-400 text-sm"></i>
                <span>Prospective Students &amp; Research Inquiries</span>
              </div>
              <p className="font-sans">
                Dr. Yuan Shyong Ooi welcomes inquiries regarding graduate research, undergraduate research projects, or seminar invitations in Differential Geometry and Geometric Analysis.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
