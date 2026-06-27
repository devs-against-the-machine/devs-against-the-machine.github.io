import { useMemo, useState } from 'react';
import type { AltCategory } from '../data/alternatives';

interface Labels {
  placeholder: string;
  empty: string;
  createYourOwn: string;
  all: string;
}

interface Props {
  data: AltCategory[];
  cyoCta: string;
  labels: Labels;
}

const norm = (s: string) =>
  s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

export default function AltFilter({ data, cyoCta, labels }: Props) {
  const [query, setQuery] = useState('');
  const [type, setType] = useState<string>('all');

  const types = useMemo(() => {
    const set = new Set<string>();
    data.forEach((c) => c.alternatives.forEach((a) => a.type.forEach((t) => set.add(t))));
    return Array.from(set).sort();
  }, [data]);

  const filtered = useMemo(() => {
    const q = norm(query.trim());
    return data
      .map((cat) => {
        const haystack = norm(
          [cat.category, ...cat.bigTech, ...cat.keywords, ...cat.alternatives.map((a) => a.name)].join(' ')
        );
        const matchesQuery = q === '' || haystack.includes(q);
        const alts =
          type === 'all'
            ? cat.alternatives
            : cat.alternatives.filter((a) => a.type.includes(type as never));
        const matchesType = type === 'all' || alts.length > 0;
        return matchesQuery && matchesType ? { ...cat, alternatives: alts } : null;
      })
      .filter(Boolean) as AltCategory[];
  }, [data, query, type]);

  return (
    <div>
      <div className="sticky top-16 z-10 -mx-4 bg-bg/90 px-4 py-3 backdrop-blur">
        <label className="sr-only" htmlFor="alt-search">{labels.placeholder}</label>
        <input
          id="alt-search"
          type="search"
          role="combobox"
          aria-expanded={filtered.length > 0}
          autoComplete="off"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={labels.placeholder}
          className="w-full rounded-lg border border-border bg-surface px-4 py-3 text-text outline-none focus:border-brand"
        />
        <div className="mt-2 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setType('all')}
            className="tag-chip"
            style={type === 'all' ? { borderColor: '#863bff', color: '#A66BFF' } : undefined}
          >
            {labels.all}
          </button>
          {types.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className="tag-chip"
              style={type === t ? { borderColor: '#863bff', color: '#A66BFF' } : undefined}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="surface-card mt-6 p-6 text-center text-muted">{labels.empty}</p>
      ) : (
        <div className="mt-6 space-y-6">
          {filtered.map((cat) => (
            <section key={cat.id} className="surface-card p-5">
              <header className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-lg">{cat.category}</h3>
                <span className="text-xs text-muted">no lugar de: {cat.bigTech.join(', ')}</span>
              </header>

              <ul className="grid gap-3 sm:grid-cols-2">
                {cat.alternatives.map((a) => (
                  <li key={a.name} className="rounded-lg border border-border bg-bg/40 p-3">
                    <div className="flex items-baseline justify-between gap-2">
                      <a href={a.url} target="_blank" rel="noopener" className="link-inline font-medium">
                        {a.name} ↗
                      </a>
                      <span className="font-mono text-[10px] uppercase text-muted">{a.type.join(' · ')}</span>
                    </div>
                    <p className="text-xs text-muted">{a.country}</p>
                    <p className="mt-1 text-sm text-text/90">{a.note}</p>
                  </li>
                ))}
              </ul>

              {cat.createYourOwn && (
                <p className="mt-4 rounded-lg border border-brand/40 bg-brand/10 p-3 text-sm">
                  <strong className="text-brand-2">{labels.createYourOwn}: </strong>
                  {cat.createYourOwn.reason} {cyoCta}
                </p>
              )}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
