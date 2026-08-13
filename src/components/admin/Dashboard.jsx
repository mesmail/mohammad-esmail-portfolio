import React, { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { Download, ExternalLink, Sparkles } from 'lucide-react';
import { backend } from '@/lib/backend';
import { SEED } from '@/lib/seed';
import { LIST_ENTITIES, SINGLE_ENTITIES } from '@/lib/entities';
import { COLLECTIONS, ADMIN_ORDER } from '@/lib/collections';

async function upsertSingle(name, data) {
  const existing = await backend.data.getSingle(name).catch(() => null);
  if (existing?.id) return backend.data.update(name, existing.id, data);
  return backend.data.create(name, data);
}

export default function Dashboard() {
  const qc = useQueryClient();
  const [busy, setBusy] = useState(false);
  const [log, setLog] = useState([]);

  const importSeed = async () => {
    if (!window.confirm(
      'Import the original portfolio content as a starting point?\n\n' +
      'This ADDS records to list sections and fills the single records (Profile, Contact, Site settings). ' +
      'Run it once on an empty site.'
    )) return;

    setBusy(true);
    setLog([]);
    const add = (msg) => setLog((l) => [...l, msg]);

    try {
      for (const name of SINGLE_ENTITIES) {
        if (SEED[name]) { await upsertSingle(name, SEED[name]); add(`✓ ${name}`); }
      }
      for (const name of LIST_ENTITIES) {
        const records = SEED[name] || [];
        if (records.length) {
          for (const rec of records) await backend.data.create(name, rec);
          add(`✓ ${name} (${records.length})`);
        }
      }
      qc.invalidateQueries();
      add('Done. Review each section and edit as needed.');
    } catch (err) {
      add(`Error: ${err?.message || 'import failed'}`);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div>
      <div className="mb-8">
        <h2 className="font-heading text-2xl font-bold text-ink-text">Dashboard</h2>
        <p className="mt-1 text-sm text-ink-muted">
          Manage every section of your portfolio from here. All content is stored in the database
          and reflects on the live site immediately.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {ADMIN_ORDER.map((name) => {
          const cfg = COLLECTIONS[name];
          const Icon = cfg.icon;
          return (
            <Link
              key={name}
              to={`/admin/${name}`}
              className="group flex items-center gap-3 rounded-xl border border-hairline bg-surface/40 p-4 transition-colors hover:border-aqua/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-hairline bg-ink/60 text-aqua">
                <Icon size={18} />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink-text">{cfg.label}</p>
                <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted/70">
                  {cfg.kind}
                </p>
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-10 rounded-2xl border border-aqua/20 bg-surface/40 p-6">
        <div className="flex items-center gap-2 text-aqua">
          <Sparkles size={18} />
          <h3 className="font-heading text-lg font-semibold text-ink-text">Quick start</h3>
        </div>
        <p className="mt-2 max-w-2xl text-sm text-ink-muted">
          Start from a blank slate, or import the original portfolio content (Mohammad Esmail's
          bio, experience, projects, research and more) as an editable starting point.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={importSeed}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-lg bg-aqua px-4 py-2 text-sm font-semibold text-on-accent transition-colors hover:bg-aqua/90 disabled:opacity-60"
          >
            <Download size={15} />
            {busy ? 'Importing…' : 'Import my content'}
          </button>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-hairline px-4 py-2 text-sm text-ink-text transition-colors hover:border-aqua/40 hover:text-aqua"
          >
            <ExternalLink size={15} />
            View site
          </a>
        </div>
        {log.length > 0 && (
          <ul className="mt-5 space-y-1 font-mono text-xs text-ink-muted">
            {log.map((l, i) => <li key={i}>{l}</li>)}
          </ul>
        )}
      </div>
    </div>
  );
}
