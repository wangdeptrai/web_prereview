import React from 'react';
import { PRODUCT_FEATURES } from '../data/project';

export const FeaturesSection: React.FC = () => (
  <section id="tinh-nang" className="py-16 md:py-24 border-b border-slate-200/60 dark:border-slate-800/60 hubs-section-band">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
      <h2 className="hubs-glass inline-block rounded-2xl border px-6 py-4 text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
        Tính năng
      </h2>
      <ul className="hubs-glass rounded-2xl border p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
        {PRODUCT_FEATURES.map((item) => (
          <li key={item.title} className="flex gap-3">
            <span aria-hidden="true" className="mt-2 w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: 'var(--hubs-primary)' }} />
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-950 dark:text-white">{item.title}</h3>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">{item.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
