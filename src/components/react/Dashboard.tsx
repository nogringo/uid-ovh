import { useEffect, useState, useCallback } from 'react';
import { useStore } from '@nanostores/react';
import { $user } from '../../lib/store';
import { restoreSession, disconnect, shortNpub } from '../../lib/signer';
import { api, isMock } from '../../lib/api';
import { config } from '../../lib/config';
import type { Alias } from '../../lib/types';
import { useTranslations, type Lang } from '../../i18n/utils';
import AliasManager from './AliasManager';
import Connect from './Connect';
import Toaster from './Toaster';

export type T = ReturnType<typeof useTranslations>;

interface Props {
  lang: Lang;
}

export default function Dashboard({ lang }: Props) {
  const t = useTranslations(lang);
  const user = useStore($user);

  const [aliases, setAliases] = useState<Alias[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    void restoreSession();
  }, []);

  const refresh = useCallback(async () => {
    if (!$user.get()) return;
    setLoading(true);
    try {
      setAliases(await api.listAliases());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (user) void refresh();
    else setAliases([]);
  }, [user?.pubkey, refresh]);

  if (!user) {
    return (
      <>
        <section className="gate card">
          <h1 className="gate-title">{t('dash.title')}</h1>
          <p className="gate-sub">{t('dash.connectPrompt', { domain: config.aliasDomain })}</p>
          <Connect t={t} />
          {isMock && <DemoNote lang={lang} />}
        </section>
        <Toaster />
      </>
    );
  }

  return (
    <div className="dash">
      <header className="dash-head">
        <div>
          <h1 className="dash-title">{t('dash.title')}</h1>
          <p className="dash-id">
            <span className="dash-id-label">{t('dash.connectedAs')}</span>
            <code className="addr">{shortNpub(user.npub)}</code>
          </p>
        </div>
        <button className="btn btn-ghost" onClick={() => void disconnect()}>
          {t('dash.disconnect')}
        </button>
      </header>

      {isMock && <DemoNote lang={lang} />}

      <AliasManager t={t} aliases={aliases} loading={loading} onChange={refresh} />
      <Toaster />
    </div>
  );
}

function DemoNote({ lang }: { lang: Lang }) {
  const msg =
    lang === 'fr'
      ? 'Mode démo : les alias sont stockés dans votre navigateur. Branchez le vrai backend avec PUBLIC_API_MODE=live.'
      : 'Demo mode: aliases are stored in your browser. Wire the real backend with PUBLIC_API_MODE=live.';
  return <p className="demo-note">{msg}</p>;
}
