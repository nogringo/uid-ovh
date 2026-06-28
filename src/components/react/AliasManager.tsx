import { useMemo, useState } from 'react';
import { api } from '../../lib/api';
import { config } from '../../lib/config';
import { checkLocalPart } from '../../lib/nostr';
import { toast } from '../../lib/toast';
import type { Alias, Visibility } from '../../lib/types';
import { errKey } from './errors';
import type { T } from './Dashboard';

interface Props {
  t: T;
  aliases: Alias[];
  loading: boolean;
  onChange: () => Promise<void>;
}

export default function AliasManager({ t, aliases, loading, onChange }: Props) {
  const [local, setLocal] = useState('');
  const [visibility, setVisibility] = useState<Visibility>('public');
  const [busy, setBusy] = useState(false);

  const localError = useMemo(() => (local.length === 0 ? null : checkLocalPart(local)), [local]);
  const canSubmit = local.length > 0 && localError === null && !busy;

  async function create() {
    if (!canSubmit) return;
    setBusy(true);
    try {
      await api.claimAlias(local, visibility);
      setLocal('');
      await onChange();
    } catch (err) {
      toast(t(errKey(err)));
    } finally {
      setBusy(false);
    }
  }

  const countKey = aliases.length === 1 ? 'alias.count' : 'alias.countPlural';

  return (
    <section className="card aliases">
      <div className="aliases-top">
        <h2 className="aliases-title">{t('alias.title')}</h2>
        <span className="aliases-count">
          {t(countKey, { used: aliases.length })} {t('alias.freeHint', { max: config.freeMaxAliases })}
        </span>
      </div>

      <form
        className="alias-form"
        onSubmit={(e) => {
          e.preventDefault();
          void create();
        }}
      >
        <div className="alias-input">
          <input
            type="text"
            inputMode="email"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            placeholder={t('alias.localPlaceholder')}
            value={local}
            aria-invalid={localError !== null}
            aria-label="local part"
            onChange={(e) => setLocal(e.target.value.toLowerCase().trim())}
          />
          <span className="alias-domain">@{config.aliasDomain}</span>
        </div>

        <div className="alias-actions">
          <fieldset className="seg" aria-label="visibility">
            <button
              type="button"
              className={visibility === 'public' ? 'active' : ''}
              onClick={() => setVisibility('public')}
            >
              {t('alias.public')}
            </button>
            <button
              type="button"
              className={visibility === 'private' ? 'active' : ''}
              onClick={() => setVisibility('private')}
            >
              {t('alias.private')}
            </button>
          </fieldset>
          <button type="submit" className="btn btn-primary" disabled={!canSubmit}>
            {busy ? t('status.signing') : t('alias.create')}
          </button>
        </div>

        <p className={`alias-hint ${localError ? 'is-error' : ''}`}>
          {localError ? t(`err.${localError}`) : t('alias.localHint')}
        </p>
        <p className="alias-vis-hint">{t('alias.visibilityHint')}</p>
      </form>

      <div className="alias-list">
        {loading && aliases.length === 0 && <p className="muted">{t('status.loading')}</p>}
        {!loading && aliases.length === 0 && <p className="muted">{t('alias.empty')}</p>}
        {aliases.map((a) => (
          <AliasRow key={`${a.localPart}@${a.domain}`} t={t} alias={a} onChange={onChange} />
        ))}
      </div>
    </section>
  );
}

function AliasRow({ t, alias, onChange }: { t: T; alias: Alias; onChange: () => Promise<void> }) {
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const isPublic = alias.visibility === 'public';

  async function run(fn: () => Promise<unknown>) {
    setBusy(true);
    try {
      await fn();
      await onChange();
    } catch (err) {
      toast(t(errKey(err)));
    } finally {
      setBusy(false);
    }
  }

  function toggleVisibility() {
    void run(() => api.setVisibility(alias, isPublic ? 'private' : 'public'));
  }
  function remove() {
    setConfirming(false);
    void run(() => api.deleteAlias(alias));
  }

  return (
    <div className="alias-item">
      <code className="alias-addr">
        {alias.localPart}
        <span className="at">@</span>
        {alias.domain}
      </code>

      {confirming ? (
        <div className="alias-confirm">
          <span className="alias-confirm-q">{t('alias.releaseConfirm')}</span>
          <button type="button" className="chip chip-danger" onClick={remove} disabled={busy}>
            {t('alias.delete')}
          </button>
          <button type="button" className="chip" onClick={() => setConfirming(false)} disabled={busy}>
            {t('alias.cancel')}
          </button>
        </div>
      ) : (
        <div className="alias-toggles">
          <button
            type="button"
            className={`chip ${isPublic ? 'chip-on' : ''}`}
            onClick={toggleVisibility}
            disabled={busy}
            title={isPublic ? t('alias.makePrivate') : t('alias.makePublic')}
          >
            {isPublic ? t('alias.public') : t('alias.private')}
          </button>
          <button
            type="button"
            className="chip chip-danger"
            onClick={() => setConfirming(true)}
            disabled={busy}
            title={t('alias.delete')}
            aria-label={t('alias.delete')}
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
