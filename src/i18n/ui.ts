export const languages = {
  en: 'English',
  fr: 'Français',
} as const;

export const defaultLang = 'en';
export type Lang = keyof typeof languages;

// Flat dictionary. Keys are shared across locales; missing FR keys fall back to EN.
export const ui = {
  en: {
    'meta.home.title': 'Your Nostr key, an email address',
    'meta.home.desc':
      'uid.ovh is a Nostr ⇄ email bridge. Sign in with your Nostr key and claim a real @uid.ovh email address. No password, no inbox to babysit.',
    'meta.dash.title': 'Aliases',
    'meta.dash.desc': 'Manage your @uid.ovh aliases. Connect with your Nostr key.',

    'nav.howItWorks': 'How it works',
    'nav.bridge': 'The bridge',
    'nav.dashboard': 'My aliases',
    'nav.connect': 'Connect',

    'hero.eyebrow': 'Nostr ⇄ email bridge',
    'hero.title': 'Your Nostr key is now an email address.',
    'hero.subtitle':
      'uid.ovh bridges Nostr and ordinary email. Claim a real {domain} address tied to your keys, send and receive with anyone, Nostr or not.',
    'hero.ctaPrimary': 'Claim your address',
    'hero.ctaSecondary': 'How it works',
    'hero.bridgeKey': 'your Nostr key',
    'hero.bridgeMail': 'real email',
    'hero.note': 'Your keys, never ours · NIP-05 verified · No ads, no analytics, no cookies',

    'bridge.title': 'What crosses the bridge',
    'bridge.subtitle': 'uid.ovh translates between two worlds so you live in just one.',
    'bridge.outbound.title': 'Nostr → email',
    'bridge.outbound.body':
      'A signed Nostr message leaves the bridge as an ordinary SMTP email to any inbox in the world.',
    'bridge.inbound.title': 'Email → Nostr',
    'bridge.inbound.body':
      'An email sent to your {domain} alias is delivered back to you as a Nostr message.',
    'bridge.nip05.title': 'Doubles as NIP-05',
    'bridge.nip05.body':
      'Your public alias is also a NIP-05 identifier, so people can verify your name@{domain} on Nostr.',

    'features.title': 'Email, the Nostr way',
    'feature.keys.title': 'Sign in with your keys',
    'feature.keys.body':
      'Extension (NIP-07), remote signer (NIP-46), or a local private key (nsec). Your identity is your key. Nothing to remember, no secret shared with us.',
    'feature.alias.title': 'Aliases you manage',
    'feature.alias.body':
      'Claim addresses, make them public or private, release them. Every change is authorized by a signature from your key.',
    'feature.real.title': 'Reaches real inboxes',
    'feature.real.body':
      'Messages cross the bridge as ordinary email, so anyone can write to you and you can write to anyone, Nostr account or not.',

    'how.title': 'Three steps to a custom address',
    'how.subtitle':
      'Your npub already works as npub…@{domain} (hex and base36 too). Claim a short name only when you want one.',
    'how.step1.title': 'Connect your key',
    'how.step1.body':
      'Sign in with a Nostr extension, a remote signer, or your private key. You prove ownership by signing, never by handing over a secret.',
    'how.step2.title': 'Claim an alias',
    'how.step2.body':
      'Pick a name on {domain}. You sign the claim and the alias is yours, instantly verifiable as NIP-05.',
    'how.step3.title': 'Send & receive',
    'how.step3.body':
      'Outbound Nostr messages leave as email; inbound email comes back over Nostr. The bridge handles the translation both ways.',

    'cta.title': 'Ready to bridge your keys?',
    'cta.body': 'Connect in seconds. No account, no password, just your Nostr identity.',
    'cta.button': 'Claim your address',

    'footer.tagline': 'The Nostr ⇄ email bridge.',
    'footer.resources': 'Resources',
    'footer.rights': 'Email on your Nostr keys.',

    // Dashboard
    'dash.title': 'My aliases',
    'dash.connectPrompt':
      'Connect your Nostr key to claim and manage your {domain} aliases.',
    'dash.connect': 'Connect Nostr key',
    'dash.connectMethods': 'Extension · remote signer · nsec',
    'dash.disconnect': 'Disconnect',
    'dash.connectedAs': 'Connected as',
    'dash.back': 'Back to home',

    'connect.extensionBtn': 'Connect with extension',
    'connect.extensionNone': 'No NIP-07 extension detected. Install one (Alby, nos2x…) or use another method below.',
    'connect.or': 'or',
    'connect.bunker': 'Remote signer (NIP-46)',
    'connect.bunkerPlaceholder': 'bunker://… or name@domain',
    'connect.bunkerBtn': 'Connect',
    'connect.nsec': 'Private key (nsec)',
    'connect.nsecPlaceholder': 'nsec1…',
    'connect.nsecBtn': 'Connect',
    'connect.nsecWarn': 'Least safe: the key is kept only in this tab and never stored. Prefer an extension or remote signer for a key you care about.',
    'connect.connecting': 'Connecting…',
    'connect.authPrompt': 'Waiting for approval in your remote signer.',
    'connect.authOpen': 'Open signer to approve →',

    'alias.title': 'Your aliases',
    'alias.empty': 'No aliases yet. Claim your first one above.',
    'alias.localPlaceholder': 'yourname',
    'alias.create': 'Claim alias',
    'alias.public': 'Public',
    'alias.private': 'Private',
    'alias.makePublic': 'Make public',
    'alias.makePrivate': 'Make private',
    'alias.delete': 'Release',
    'alias.deleteConfirm': 'Release this alias? It stops resolving and someone else could claim it.',
    'alias.releaseConfirm': 'Release this alias?',
    'alias.cancel': 'Cancel',
    'alias.visibilityHint':
      'Public aliases resolve through NIP-05 and can receive mail. Private ones stay hidden.',
    'alias.count': 'You have {used} alias.',
    'alias.countPlural': 'You have {used} aliases.',
    'alias.freeHint': 'Free plan: up to {max} aliases. Premium: unlimited.',
    'alias.localHint': 'Letters, digits, dots and dashes. 6 to 47 characters.',

    // Status / errors
    'status.loading': 'Loading…',
    'status.signing': 'Waiting for signature…',
    'status.working': 'Working…',
    'err.generic': 'Something went wrong. Please try again.',
    'err.noSigner': 'No Nostr signer found. Install an extension or use a remote signer.',
    'err.no_extension': 'No Nostr extension found. Install one or use another method.',
    'err.invalid_nsec': 'That is not a valid nsec private key.',
    'err.invalid_bunker': 'Could not read that bunker URL or address.',
    'err.bunker_failed': 'Could not reach the remote signer. Check the URL and try again.',
    'err.not_connected': 'Connect your Nostr key first.',
    'err.alias_taken': 'That address is already taken.',
    'err.alias_limit_reached': 'You have reached your plan’s alias limit.',
    'err.domain_not_allowed': 'Your plan cannot claim an alias on this domain.',
    'err.domain_not_managed': 'This domain is not handled by the bridge.',
    'err.account_disabled': 'This account is disabled.',
    'err.invalid_local_part': 'Use 6 to 47 letters, digits, dots or dashes.',
    'err.reserved_local_part': 'That name is reserved. Please pick another.',
    'err.encoded_not_claimable': 'That name looks like an encoded key and cannot be claimed.',
    'err.alias_not_found': 'That alias no longer exists.',
    'err.not_owner': 'You do not own that alias.',
    'err.missing_auth': 'Authentication failed. Reconnect your key and try again.',
    'err.invalid_signature': 'Signature could not be verified. Try again.',
    'err.stale_event': 'Your device clock is off. Sync the time and try again.',
  },

  fr: {
    'meta.home.title': 'Votre clé Nostr, une adresse email',
    'meta.home.desc':
      'uid.ovh est une passerelle Nostr ⇄ email. Connectez-vous avec votre clé Nostr et réservez une vraie adresse @uid.ovh, sans mot de passe ni boîte à surveiller.',
    'meta.dash.title': 'Alias',
    'meta.dash.desc': 'Gérez vos alias @uid.ovh. Connectez-vous avec votre clé Nostr.',

    'nav.howItWorks': 'Comment ça marche',
    'nav.bridge': 'La passerelle',
    'nav.dashboard': 'Mes alias',
    'nav.connect': 'Se connecter',

    'hero.eyebrow': 'Passerelle Nostr ⇄ email',
    'hero.title': 'Votre clé Nostr devient une adresse email.',
    'hero.subtitle':
      'uid.ovh relie Nostr et l’email classique. Réservez une vraie adresse {domain} liée à vos clés, écrivez et recevez de tout le monde, Nostr ou non.',
    'hero.ctaPrimary': 'Réserver mon adresse',
    'hero.ctaSecondary': 'Comment ça marche',
    'hero.bridgeKey': 'votre clé Nostr',
    'hero.bridgeMail': 'un vrai email',
    'hero.note': 'Vos clés, jamais les nôtres · vérifié NIP-05 · Ni pub, ni analytics, ni cookies',

    'bridge.title': 'Ce qui traverse la passerelle',
    'bridge.subtitle': 'uid.ovh fait la traduction entre deux mondes pour que vous n’en habitiez qu’un.',
    'bridge.outbound.title': 'Nostr → email',
    'bridge.outbound.body':
      'Un message Nostr signé ressort de la passerelle comme un email SMTP ordinaire, vers n’importe quelle boîte au monde.',
    'bridge.inbound.title': 'Email → Nostr',
    'bridge.inbound.body':
      'Un email envoyé à votre alias {domain} vous revient sous forme de message Nostr.',
    'bridge.nip05.title': 'Sert aussi de NIP-05',
    'bridge.nip05.body':
      'Votre alias public est aussi un identifiant NIP-05 : on peut vérifier votre nom@{domain} sur Nostr.',

    'features.title': 'L’email, façon Nostr',
    'feature.keys.title': 'Connexion par vos clés',
    'feature.keys.body':
      'Extension (NIP-07), signer distant (NIP-46) ou clé privée locale (nsec). Votre identité, c’est votre clé. Rien à retenir, aucun secret confié.',
    'feature.alias.title': 'Des alias que vous gérez',
    'feature.alias.body':
      'Réservez des adresses, rendez-les publiques ou privées, libérez-les. Chaque changement est autorisé par une signature de votre clé.',
    'feature.real.title': 'Atteint les vraies boîtes',
    'feature.real.body':
      'Les messages traversent comme des emails ordinaires : tout le monde peut vous écrire et vous pouvez écrire à tous, compte Nostr ou non.',

    'how.title': 'Trois étapes vers une adresse personnalisée',
    'how.subtitle':
      'Votre npub fonctionne déjà en npub…@{domain} (le hex et le base36 aussi). Réservez un nom court seulement si vous le voulez.',
    'how.step1.title': 'Connectez votre clé',
    'how.step1.body':
      'Connectez-vous via une extension Nostr, un signer distant ou votre clé privée. Vous prouvez la possession en signant, jamais en confiant un secret.',
    'how.step2.title': 'Réservez un alias',
    'how.step2.body':
      'Choisissez un nom sur {domain}. Vous signez la réservation et l’alias est à vous, immédiatement vérifiable en NIP-05.',
    'how.step3.title': 'Envoyez & recevez',
    'how.step3.body':
      'Vos messages Nostr sortants partent en email ; les emails entrants reviennent via Nostr. La passerelle traduit dans les deux sens.',

    'cta.title': 'Prêt à relier vos clés ?',
    'cta.body': 'Connexion en quelques secondes. Pas de compte, pas de mot de passe, juste votre identité Nostr.',
    'cta.button': 'Réserver mon adresse',

    'footer.tagline': 'La passerelle Nostr ⇄ email.',
    'footer.resources': 'Ressources',
    'footer.rights': 'L’email adossé à vos clés Nostr.',

    'dash.title': 'Mes alias',
    'dash.connectPrompt':
      'Connectez votre clé Nostr pour réserver et gérer vos alias {domain}.',
    'dash.connect': 'Connecter ma clé Nostr',
    'dash.connectMethods': 'Extension · signer distant · nsec',
    'dash.disconnect': 'Se déconnecter',
    'dash.connectedAs': 'Connecté en tant que',
    'dash.back': 'Retour à l’accueil',

    'connect.extensionBtn': 'Se connecter avec l’extension',
    'connect.extensionNone': 'Aucune extension NIP-07 détectée. Installez-en une (Alby, nos2x…) ou utilisez une autre méthode ci-dessous.',
    'connect.or': 'ou',
    'connect.bunker': 'Signer distant (NIP-46)',
    'connect.bunkerPlaceholder': 'bunker://… ou nom@domaine',
    'connect.bunkerBtn': 'Connecter',
    'connect.nsec': 'Clé privée (nsec)',
    'connect.nsecPlaceholder': 'nsec1…',
    'connect.nsecBtn': 'Connecter',
    'connect.nsecWarn': 'Le moins sûr : la clé reste uniquement dans cet onglet et n’est jamais stockée. Préférez une extension ou un signer distant pour une clé à laquelle vous tenez.',
    'connect.connecting': 'Connexion…',
    'connect.authPrompt': 'En attente d’approbation dans votre signer distant.',
    'connect.authOpen': 'Ouvrir le signer pour approuver →',

    'alias.title': 'Vos alias',
    'alias.empty': 'Aucun alias pour l’instant. Réservez le premier ci-dessus.',
    'alias.localPlaceholder': 'votrenom',
    'alias.create': 'Réserver',
    'alias.public': 'Public',
    'alias.private': 'Privé',
    'alias.makePublic': 'Rendre public',
    'alias.makePrivate': 'Rendre privé',
    'alias.delete': 'Libérer',
    'alias.deleteConfirm': 'Libérer cet alias ? Il cesse de résoudre et quelqu’un d’autre pourra le réserver.',
    'alias.releaseConfirm': 'Libérer cet alias ?',
    'alias.cancel': 'Annuler',
    'alias.visibilityHint':
      'Les alias publics résolvent en NIP-05 et reçoivent du courrier. Les privés restent cachés.',
    'alias.count': 'Vous avez {used} alias.',
    'alias.countPlural': 'Vous avez {used} alias.',
    'alias.freeHint': 'Offre gratuite : jusqu’à {max} alias. Premium : illimité.',
    'alias.localHint': 'Lettres, chiffres, points et tirets. 6 à 47 caractères.',

    'status.loading': 'Chargement…',
    'status.signing': 'En attente de signature…',
    'status.working': 'Traitement…',
    'err.generic': 'Une erreur est survenue. Réessayez.',
    'err.noSigner': 'Aucun signer Nostr trouvé. Installez une extension ou utilisez un signer distant.',
    'err.no_extension': 'Aucune extension Nostr trouvée. Installez-en une ou utilisez une autre méthode.',
    'err.invalid_nsec': 'Ceci n’est pas une clé privée nsec valide.',
    'err.invalid_bunker': 'Impossible de lire cette URL bunker ou cette adresse.',
    'err.bunker_failed': 'Impossible de joindre le signer distant. Vérifiez l’URL et réessayez.',
    'err.not_connected': 'Connectez d’abord votre clé Nostr.',
    'err.alias_taken': 'Cette adresse est déjà prise.',
    'err.alias_limit_reached': 'Vous avez atteint la limite d’alias de votre offre.',
    'err.domain_not_allowed': 'Votre offre ne permet pas de réserver un alias sur ce domaine.',
    'err.domain_not_managed': 'Ce domaine n’est pas géré par la passerelle.',
    'err.account_disabled': 'Ce compte est désactivé.',
    'err.invalid_local_part': 'Utilisez 6 à 47 lettres, chiffres, points ou tirets.',
    'err.reserved_local_part': 'Ce nom est réservé. Choisissez-en un autre.',
    'err.encoded_not_claimable': 'Ce nom ressemble à une clé encodée et ne peut pas être réservé.',
    'err.alias_not_found': 'Cet alias n’existe plus.',
    'err.not_owner': 'Cet alias ne vous appartient pas.',
    'err.missing_auth': 'Échec de l’authentification. Reconnectez votre clé et réessayez.',
    'err.invalid_signature': 'Signature non vérifiable. Réessayez.',
    'err.stale_event': 'L’horloge de votre appareil est décalée. Synchronisez l’heure et réessayez.',
  },
} as const;

export type UiKey = keyof (typeof ui)['en'];
