import { useState } from 'react';
import { useStore } from '@nanostores/react';
import { connectBunker, connectExtension, connectNsec, hasExtension } from '../../lib/signer';
import { $authUrl } from '../../lib/store';
import { toast } from '../../lib/toast';
import { errKey } from './errors';
import type { T } from './Dashboard';

type Busy = 'ext' | 'bunker' | 'nsec' | null;

export default function Connect({ t }: { t: T }) {
  const [bunker, setBunker] = useState('');
  const [nsec, setNsec] = useState('');
  const [busy, setBusy] = useState<Busy>(null);
  const authUrl = useStore($authUrl);
  const extAvailable = hasExtension();

  async function run(kind: Exclude<Busy, null>, fn: () => Promise<void>) {
    setBusy(kind);
    try {
      await fn();
    } catch (e) {
      toast(t(errKey(e)));
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="connect">
      <div className="connect-method">
        <button
          type="button"
          className="btn btn-brand connect-ext"
          disabled={!extAvailable || busy !== null}
          onClick={() => void run('ext', () => connectExtension())}
        >
          {busy === 'ext' ? t('connect.connecting') : t('connect.extensionBtn')}
        </button>
        {!extAvailable && <p className="connect-note">{t('connect.extensionNone')}</p>}
      </div>

      <div className="connect-or" aria-hidden="true">
        <span>{t('connect.or')}</span>
      </div>

      <form
        className="connect-method"
        onSubmit={(e) => {
          e.preventDefault();
          if (bunker.trim()) void run('bunker', () => connectBunker(bunker));
        }}
      >
        <label className="connect-label" htmlFor="connect-bunker">
          {t('connect.bunker')}
        </label>
        <div className="connect-row">
          <input
            id="connect-bunker"
            className="connect-input"
            type="text"
            inputMode="url"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            placeholder={t('connect.bunkerPlaceholder')}
            value={bunker}
            onChange={(e) => setBunker(e.target.value)}
          />
          <button type="submit" className="btn" disabled={!bunker.trim() || busy !== null}>
            {busy === 'bunker' ? t('connect.connecting') : t('connect.bunkerBtn')}
          </button>
        </div>
        {busy === 'bunker' && authUrl && (
          <p className="connect-auth">
            {t('connect.authPrompt')}{' '}
            <a className="connect-auth-link" href={authUrl} target="_blank" rel="noopener noreferrer">
              {t('connect.authOpen')}
            </a>
          </p>
        )}
      </form>

      <form
        className="connect-method"
        onSubmit={(e) => {
          e.preventDefault();
          if (nsec.trim()) void run('nsec', () => connectNsec(nsec));
        }}
      >
        <label className="connect-label" htmlFor="connect-nsec">
          {t('connect.nsec')}
        </label>
        <div className="connect-row">
          <input
            id="connect-nsec"
            className="connect-input"
            type="password"
            autoCapitalize="none"
            autoComplete="off"
            spellCheck={false}
            placeholder={t('connect.nsecPlaceholder')}
            value={nsec}
            onChange={(e) => setNsec(e.target.value.trim())}
          />
          <button type="submit" className="btn" disabled={!nsec.trim() || busy !== null}>
            {busy === 'nsec' ? t('connect.connecting') : t('connect.nsecBtn')}
          </button>
        </div>
        <p className="connect-warn">{t('connect.nsecWarn')}</p>
      </form>
    </div>
  );
}
