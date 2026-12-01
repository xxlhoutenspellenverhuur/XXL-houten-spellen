import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Loader2,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import {
  BUSINESS,
  FORM_GAME_OPTIONS,
  GAMES,
  INDIVIDUAL_TOTAL,
  PACKAGE_DEAL,
  PHOTOS,
  formatEuro,
  whatsappUrl,
  type PhotoAsset,
} from './data/games';

const NAV_LINKS = [
  { href: '#spellen', label: 'Onze spellen' },
  { href: '#verhaal', label: 'Over ons' },
  { href: '#faq', label: 'Veelgestelde vragen' },
  { href: '#contact', label: 'Contact' },
];

function SitePhoto({
  photo,
  className,
  eager = false,
}: {
  photo: PhotoAsset;
  className: string;
  eager?: boolean;
}) {
  if (!photo.src) {
    return (
      <div
        role="img"
        aria-label={`${photo.alt} (foto volgt)`}
        className={`flex items-center justify-center bg-secondary text-center text-secondary-foreground ${className}`}
      >
        <span className="px-6 text-sm font-medium opacity-70">Foto volgt binnenkort</span>
      </div>
    );
  }

  return (
    <img
      src={photo.src}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className={`object-cover ${className}`}
    />
  );
}

function SiteHeader({ onRequestPackage }: { onRequestPackage: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solidHeader = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solidHeader
          ? 'bg-background/95 text-foreground shadow-sm backdrop-blur'
          : 'bg-transparent text-forest-foreground'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-20">
        <a href="#top" className="leading-none" aria-label={`${BUSINESS.name}, naar boven`}>
          <span className="block font-display text-xl font-extrabold tracking-tight md:text-2xl">
            XXL <span className={solidHeader ? 'text-accent' : 'text-wood-light'}>Houten</span>{' '}
            Spellen
          </span>
          <span className="eyebrow mt-1 block text-[0.6rem] opacity-80">{BUSINESS.tagline}</span>
        </a>

        <nav aria-label="Hoofdnavigatie" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold opacity-90 hover:opacity-100 hover:underline underline-offset-4"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRequestPackage}
            className="hidden rounded-lg bg-cta px-4 py-2.5 text-sm font-bold text-cta-foreground transition hover:brightness-110 sm:inline-block cursor-pointer"
          >
            Vraag een pakket aan
          </button>

          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg lg:hidden cursor-pointer"
            aria-label={menuOpen ? 'Menu sluiten' : 'Menu openen'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobiel menu"
          className="border-t bg-background px-5 pb-6 pt-2 text-foreground lg:hidden"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block border-b py-3.5 text-base font-semibold"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onRequestPackage();
            }}
            className="mt-5 w-full rounded-lg bg-cta px-4 py-3.5 font-bold text-cta-foreground cursor-pointer"
          >
            Vraag een pakket aan
          </button>
        </nav>
      )}
    </header>
  );
}

const INPUT_CLASS =
  'w-full rounded-lg border border-input bg-card px-3.5 py-3 text-base outline-none focus:border-ring focus:ring-2 focus:ring-ring/30';
const LABEL_CLASS = 'mb-1.5 block text-sm font-semibold';

function RequestForm({
  selected,
  setSelected,
  onOpenPrivacy,
}: {
  selected: string[];
  setSelected: React.Dispatch<React.SetStateAction<string[]>>;
  onOpenPrivacy: () => void;
}) {
  const startedAt = useRef(Date.now());
  const submittingRef = useRef(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    message: '',
    website: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');

  const updateField =
    (key: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [key]: e.target.value }));
    };

  const toggleGame = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submittingRef.current) return;

    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Vul je naam in.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Vul een geldig e-mailadres in.';
    }
    if (!form.date) nextErrors.date = 'Kies een datum.';

    setErrors(nextErrors);
    const firstErr = Object.keys(nextErrors)[0];
    if (firstErr) {
      document.getElementById(`f-${firstErr}`)?.focus();
      return;
    }

    submittingRef.current = true;
    setStatus('sending');

    try {
      if (form.website || Date.now() - startedAt.current < 2500) {
        setStatus('done');
        return;
      }

      const selectedNames = selected
        .map((id) => FORM_GAME_OPTIONS.find((opt) => opt.id === id)?.name ?? id)
        .join(', ');

      const response = await fetch(`https://formsubmit.co/ajax/${BUSINESS.formSubmitId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `Nieuwe aanvraag: ${form.name.trim()} (${form.date})`,
          _replyto: form.email.trim(),
          _template: 'table',
          _captcha: 'false',
          _honey: '',
          Naam: form.name.trim(),
          'E-mail': form.email.trim(),
          Telefoon: form.phone.trim() || '-',
          'Gewenste datum': form.date,
          Spellen: selectedNames || '-',
          Bericht: form.message.trim() || '-',
        }),
      });

      const payload = await response.json().catch(() => ({}));
      if (!response.ok || (payload.success !== true && payload.success !== 'true')) {
        throw new Error('Versturen mislukt');
      }

      setStatus('done');
    } catch {
      setStatus('error');
    } finally {
      submittingRef.current = false;
    }
  }

  if (status === 'done') {
    return (
      <div role="status" className="rounded-md border bg-card p-8 text-center md:p-12">
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
        <p className="mt-4 font-display text-2xl font-bold">Aanvraag verstuurd!</p>
        <p className="mt-2 text-muted-foreground">
          Bedankt! We nemen zo snel mogelijk contact met je op. Let op: dit is nog geen
          reservering, we bevestigen de beschikbaarheid persoonlijk.
        </p>
      </div>
    );
  }

  const fieldError = (key: string) =>
    errors[key] ? (
      <p id={`e-${key}`} className="mt-1 text-sm text-destructive">
        {errors[key]}
      </p>
    ) : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-md border bg-card p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="f-name" className={LABEL_CLASS}>
            Naam *
          </label>
          <input
            id="f-name"
            autoComplete="name"
            className={INPUT_CLASS}
            value={form.name}
            onChange={updateField('name')}
            aria-invalid={Boolean(errors.name)}
          />
          {fieldError('name')}
        </div>

        <div>
          <label htmlFor="f-email" className={LABEL_CLASS}>
            E-mailadres *
          </label>
          <input
            id="f-email"
            type="email"
            autoComplete="email"
            className={INPUT_CLASS}
            value={form.email}
            onChange={updateField('email')}
            aria-invalid={Boolean(errors.email)}
          />
          {fieldError('email')}
        </div>

        <div>
          <label htmlFor="f-phone" className={LABEL_CLASS}>
            Telefoonnummer
          </label>
          <input
            id="f-phone"
            type="tel"
            autoComplete="tel"
            className={INPUT_CLASS}
            value={form.phone}
            onChange={updateField('phone')}
          />
        </div>

        <div>
          <label htmlFor="f-date" className={LABEL_CLASS}>
            Gewenste datum *
          </label>
          <input
            id="f-date"
            type="date"
            className={INPUT_CLASS}
            value={form.date}
            onChange={updateField('date')}
            aria-invalid={Boolean(errors.date)}
          />
          {fieldError('date')}
        </div>
      </div>

      <fieldset className="mt-6">
        <legend className={LABEL_CLASS}>Gewenste spellen</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {FORM_GAME_OPTIONS.map((opt) => (
            <label
              key={opt.id}
              className="flex cursor-pointer items-center gap-3 rounded-lg border border-input px-3.5 py-3 has-[:checked]:border-primary has-[:checked]:bg-primary/5"
            >
              <input
                type="checkbox"
                className="h-5 w-5 accent-primary"
                checked={selected.includes(opt.id)}
                onChange={() => toggleGame(opt.id)}
              />
              <span className="text-sm font-medium">{opt.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-6">
        <label htmlFor="f-message" className={LABEL_CLASS}>
          Bericht
        </label>
        <textarea
          id="f-message"
          rows={4}
          className={INPUT_CLASS}
          value={form.message}
          onChange={updateField('message')}
          maxLength={2000}
          placeholder="Vragen of opmerkingen?"
        />
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={updateField('website')}
          />
        </label>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-5 rounded-lg bg-destructive/10 p-3 text-sm text-destructive">
          Versturen is niet gelukt. Je gegevens staan nog ingevuld, probeer het opnieuw of mail ons.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-cta px-6 py-4 font-bold text-cta-foreground transition hover:brightness-110 disabled:opacity-70 sm:w-auto cursor-pointer"
      >
        {status === 'sending' && <Loader2 className="h-5 w-5 animate-spin" />}
        {status === 'sending' ? 'Bezig met versturen…' : 'Aanvraag versturen'}
      </button>

      <p className="mt-4 text-xs text-muted-foreground">
        Een aanvraag is nog geen reservering, we bevestigen de beschikbaarheid persoonlijk.{' '}
        <a
          href="#/privacy"
          onClick={(e) => {
            e.preventDefault();
            onOpenPrivacy();
          }}
          className="underline"
        >
          Privacybeleid
        </a>
      </p>
    </form>
  );
}

function PrivacyPage({ onBack }: { onBack: () => void }) {
  return (
    <main className="mx-auto max-w-2xl px-5 py-16">
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault();
          onBack();
        }}
        className="text-sm font-semibold text-accent hover:underline"
      >
        ← Terug naar de website
      </a>
      <h1 className="mt-6 text-4xl font-extrabold">Privacybeleid</h1>
      <div className="mt-6 space-y-4 text-muted-foreground">
        <p>
          {BUSINESS.name} verzamelt alleen de gegevens die je zelf invult in het
          aanvraagformulier: naam, e-mailadres en optioneel je telefoonnummer, gewenste datum, type
          evenement, gewenste spellen, locatie en bericht.
        </p>
        <p>
          We gebruiken deze gegevens uitsluitend om contact met je op te nemen over je aanvraag. We
          delen ze niet met derden voor marketingdoeleinden en gebruiken geen trackingcookies of
          advertentiepixels.
        </p>
        <p>
          Wil je je gegevens inzien of laten verwijderen? Neem contact met ons op via +31 6 20815877
          of +31 6 46565162 of {BUSINESS.email}.
        </p>
      </div>
    </main>
  );
}

export default function App() {
  const [selectedGames, setSelectedGames] = useState<string[]>([]);
  const [isPrivacyView, setIsPrivacyView] = useState(() => {
    if (typeof window === 'undefined') return false;
    return (
      window.location.hash === '#/privacy' ||
      window.location.pathname.endsWith('/privacy')
    );
  });

  useEffect(() => {
    const syncRoute = () => {
      const privacy =
        window.location.hash === '#/privacy' ||
        window.location.pathname.endsWith('/privacy');
      setIsPrivacyView(privacy);
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    document.title = isPrivacyView
      ? 'Privacybeleid | XXL Houten Spellen'
      : 'XXL Houten Spellen Huren in Eindhoven | XXL Houten Spellen';

    const currentUrl = window.location.origin + window.location.pathname;
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;
  }, [isPrivacyView]);

  const openPrivacy = () => {
    window.location.hash = '#/privacy';
    setIsPrivacyView(true);
    window.scrollTo(0, 0);
  };

  const closePrivacy = () => {
    window.location.hash = '';
    setIsPrivacyView(false);
    window.scrollTo(0, 0);
  };

  const requestGame = (id: string) => {
    setSelectedGames((prev) => (prev.includes(id) ? prev : [...prev, id]));
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isPrivacyView) {
    return <PrivacyPage onBack={closePrivacy} />;
  }

  return (
    <div id="top" className="overflow-x-hidden">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded focus:bg-card focus:p-3"
      >
        Naar de inhoud
      </a>

      <SiteHeader onRequestPackage={() => requestGame(PACKAGE_DEAL.id)} />

      <main id="main">
        {/* Hero */}
        <section className="relative flex min-h-[92svh] items-end bg-forest text-forest-foreground">
          <SitePhoto
            photo={PHOTOS.hero}
            eager
            className="absolute inset-0 h-full w-full"
          />
          <div className="absolute inset-0 bg-hero-overlay" />
          <div className="relative mx-auto w-full max-w-6xl px-5 pb-14 pt-32 md:pb-20">
            <p className="eyebrow text-wood-light">{BUSINESS.name} · Eindhoven</p>
            <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.02] sm:text-5xl md:text-7xl">
              {BUSINESS.slogan}
            </h1>
            <p className="mt-6 max-w-xl text-lg opacity-90 md:text-xl">
              Wij verhuren XXL houten spellen voor jullie vermaak. Alle spellen hebben we zelf
              gemaakt en zijn per stuk of als pakket te huur.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#spellen"
                className="rounded-lg bg-cta px-6 py-4 text-center font-bold text-cta-foreground transition hover:brightness-110"
              >
                Bekijk onze spellen
              </a>
              <button
                type="button"
                onClick={() => requestGame(PACKAGE_DEAL.id)}
                className="rounded-lg border-2 border-forest-foreground/70 px-6 py-4 font-bold transition hover:bg-forest-foreground/10 cursor-pointer"
              >
                Pakket: alle vier voor €49
              </button>
            </div>
          </div>
        </section>

        {/* Onze spellen */}
        <section id="spellen" className="mx-auto max-w-5xl px-5 py-16 md:py-24">
          <h2 className="text-3xl font-extrabold md:text-4xl">
            XXL houten spellen huren in Eindhoven
          </h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Prijzen zijn per dag, plus een borg. Je haalt de spellen op in Eindhoven voor een feest,
            borrel of evenement.
          </p>

          <div className="mt-10 divide-y divide-border border-y">
            {GAMES.map((game, index) => (
              <article
                key={game.id}
                className="grid items-center gap-6 py-8 md:grid-cols-2 md:gap-10"
              >
                <div className={index % 2 === 1 ? 'md:order-2' : ''}>
                  <SitePhoto
                    photo={game.photo}
                    className="aspect-[4/3] h-full w-full rounded-md"
                  />
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{game.name}</h3>
                  <p className="mt-1 font-display text-lg font-bold text-accent">
                    {formatEuro(game.price)} per dag{' '}
                    <span className="font-sans text-sm font-medium text-muted-foreground">
                      + borg
                    </span>
                  </p>
                  <p className="mt-3 text-muted-foreground">{game.description}</p>
                  {game.detail && <p className="mt-2 text-sm">{game.detail}</p>}
                  <button
                    type="button"
                    onClick={() => requestGame(game.id)}
                    className="mt-5 font-bold text-primary underline underline-offset-4 hover:text-accent cursor-pointer"
                  >
                    Vraag dit spel aan →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Het XXL-pakket */}
        <section className="bg-forest text-forest-foreground">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-20">
            <div>
              <p className="eyebrow text-wood-light">Het XXL-pakket</p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Alle vier de spellen</h2>
              <p className="mt-5 flex items-baseline gap-3">
                <span className="font-display text-5xl font-extrabold text-wood-light">€49</span>
                <span className="text-lg">per dag</span>
              </p>
              <p className="mt-2 text-sm opacity-80">
                Los samen {formatEuro(INDIVIDUAL_TOTAL)}, dus je bespaart{' '}
                {formatEuro(INDIVIDUAL_TOTAL - PACKAGE_DEAL.price)}.
              </p>
              <p className="mt-5 opacity-90">
                {GAMES.map((g) => g.name).join(', ')}.
              </p>
              <button
                type="button"
                onClick={() => requestGame(PACKAGE_DEAL.id)}
                className="mt-7 rounded-lg bg-cta px-6 py-3.5 font-bold text-cta-foreground hover:brightness-110 cursor-pointer"
              >
                Vraag het XXL-pakket aan
              </button>
            </div>

            <SitePhoto
              photo={PHOTOS.jengaAction}
              className="aspect-[4/3] w-full rounded-md"
            />
          </div>
        </section>

        {/* Over ons */}
        <section id="verhaal" className="bg-secondary">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-16 md:grid-cols-2 md:py-24">
            <SitePhoto
              photo={PHOTOS.story}
              className="aspect-[4/3] h-full w-full rounded-md"
            />
            <div>
              <p className="eyebrow text-accent">Over ons</p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
                Hoi, wij zijn Eric en Timo
              </h2>
              <div className="mt-5 space-y-4 text-secondary-foreground">
                <p>
                  Wij zijn Eric en Timo, twee studenten met altijd al grote dromen. Met een gedeelde
                  liefde voor klussen, spelletjes spelen en dingen organiseren, presenteren wij ons
                  eigen bedrijfje.
                </p>
                <p>
                  We hebben vaak ideeën en zijn deze keer, in plaats van alleen plannen te maken,
                  echt aan de slag gegaan. We hebben onze eigen XXL houten spellen bedacht,
                  ontworpen en gemaakt in Eindhoven.
                </p>
                <p>
                  Wat begon met het idee om één spel te maken, beviel erg goed. Inmiddels zitten we
                  al op vier spellen, en er komen er nog meer.
                </p>
                <p>
                  We vinden het mooi dat mensen veel plezier beleven aan onze zelfgemaakte spellen.
                  Daarom verhuren we ze aan iedereen die zijn feest, borrel of evenement net wat
                  leuker wil maken.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-1">
                <p className="text-sm">
                  <strong>Eric</strong> — Applied Physics
                </p>
                <p className="text-sm">
                  <strong>Timo</strong> — Urban Systems and Real Estate
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Aanvraag */}
        <section id="contact" className="mx-auto max-w-5xl px-5 py-16 md:py-24">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <p className="eyebrow text-accent">Contact</p>
              <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">Aanvraag doen</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Laat weten wanneer en welke spellen je wilt huren. We reageren zelf en checken of
                ze vrij zijn.
              </p>
              <p className="mt-6 text-muted-foreground">
                Liever mailen?{' '}
                <a
                  href={`mailto:${BUSINESS.email}`}
                  className="break-all font-semibold text-primary underline underline-offset-4"
                >
                  {BUSINESS.email}
                </a>
              </p>
              <ol className="mt-8 space-y-3 border-l-2 border-wood-light pl-5 text-sm">
                <li>
                  <strong>1.</strong> Stuur je aanvraag met datum en spellen.
                </li>
                <li>
                  <strong>2.</strong> Wij checken of alles vrij is en bevestigen het persoonlijk.
                </li>
                <li>
                  <strong>3.</strong> Je haalt de spellen op in Eindhoven (omgeving De Hurk). Bij
                  verhuur vragen we een borg.
                </li>
              </ol>
            </div>

            <RequestForm
              selected={selectedGames}
              setSelected={setSelectedGames}
              onOpenPrivacy={openPrivacy}
            />
          </div>
        </section>

        {/* Veelgestelde vragen */}
        <section id="faq" className="bg-secondary">
          <div className="mx-auto max-w-5xl px-5 py-16 md:py-20">
            <p className="eyebrow text-accent">Veelgestelde vragen</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">
              XXL houten spellen verhuur Eindhoven
            </h2>
            <dl className="mt-8 divide-y divide-border border-y border-border">
              <div className="py-6">
                <dt className="font-display text-xl font-bold">
                  Waar kan ik XXL houten spellen huren en ophalen in Eindhoven?
                </dt>
                <dd className="mt-2 text-secondary-foreground">
                  Je haalt de handgemaakte XXL houten spellen op in Eindhoven (omgeving
                  bedrijventerrein De Hurk). Bij verhuur vragen we een borg.
                </dd>
              </div>
              <div className="py-6">
                <dt className="font-display text-xl font-bold">
                  Wat kost het om XXL houten spellen te huren in Eindhoven?
                </dt>
                <dd className="mt-2 text-secondary-foreground">
                  Losse spellen huur je vanaf €12,50 per dag (XXL Jenga, houten knikkerdoolhof en
                  pittenzak gooien €12,50; zenuwspiraal €17,50). Alle vier samen in het XXL-pakket
                  kosten €49 per dag, waarmee je €6 bespaart.
                </dd>
              </div>
              <div className="py-6">
                <dt className="font-display text-xl font-bold">
                  Hoe reserveer ik spellen bij XXL Houten Spellen Eindhoven?
                </dt>
                <dd className="mt-2 text-secondary-foreground">
                  Vul het aanvraagformulier op de website in met je gewenste datum en spellen, of
                  neem contact op via WhatsApp of e-mail (xxlhoutenspellenverhuur@gmail.com). We
                  bevestigen de beschikbaarheid persoonlijk.
                </dd>
              </div>
            </dl>
          </div>
        </section>
      </main>

      <footer className="bg-forest text-forest-foreground">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-12 md:flex-row md:justify-between">
          <div>
            <p className="font-display text-xl font-extrabold">{BUSINESS.name}</p>
            <p className="eyebrow mt-1 text-wood-light">{BUSINESS.tagline}</p>
            <a
              href={`mailto:${BUSINESS.email}`}
              className="mt-4 inline-flex items-center gap-2 text-sm hover:underline"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {BUSINESS.email}
            </a>
          </div>

          <ul className="space-y-2 text-sm">
            {BUSINESS.phones.map((phone) => (
              <li key={phone.tel} className="flex items-center gap-3">
                <a href={`tel:${phone.tel}`} className="inline-flex items-center gap-2 hover:underline">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {phone.display}
                </a>
                <a
                  href={whatsappUrl(phone.wa)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${phone.display}`}
                  className="inline-flex items-center gap-1 rounded-full border border-forest-foreground/30 px-2.5 py-0.5 text-xs hover:bg-forest-foreground/10"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="border-t border-forest-foreground/15 py-4 text-center text-xs opacity-70">
          © {new Date().getFullYear()} {BUSINESS.name} ·{' '}
          <a
            href="#/privacy"
            onClick={(e) => {
              e.preventDefault();
              openPrivacy();
            }}
            className="hover:underline"
          >
            Privacy
          </a>
        </p>
      </footer>
    </div>
  );
}
