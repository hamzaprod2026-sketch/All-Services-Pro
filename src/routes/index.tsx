import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Phone,
  MessageCircle,
  Clock,
  ShieldCheck,
  Wrench,
  Snowflake,
  WashingMachine,
  Hammer,
  MapPin,
  BadgeCheck,
  Zap,
  Wallet,
  PhoneCall,
  CalendarCheck,
  CheckCircle2,
  Thermometer,
  AlertTriangle,
  Droplets,
  Plus,
  Minus,
  Mail,
  Menu,
  X,
  ArrowUpRight,
  ArrowUp,
} from "lucide-react";

import heroImg from "@/assets/hero-technicien.jpg";
import electroImg from "@/assets/electromenager.jpg";
import reparationClimImg from "@/assets/reparation-climatisation.jpg";
import entretienClimImg from "@/assets/entretien-climatisation.jpg";
import maintenanceImg from "@/assets/maintenance-generale.jpg";
import {
  EMAIL,
  PHONE_DISPLAY,
  PHONE_TEL,
  whatsappLink,
} from "@/components/site/contact-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "All Services Pro — Climatisation & électroménager, intervention rapide au Maroc",
      },
      {
        name: "description",
        content:
          "Panne de clim ou d'électroménager ? All Services Pro intervient rapidement : installation, réparation et entretien climatisation, réparation électroménager, maintenance. Appelez ou écrivez sur WhatsApp.",
      },
      {
        property: "og:title",
        content: "All Services Pro — Dépannage clim & électroménager au Maroc",
      },
      {
        property: "og:description",
        content:
          "Techniciens qualifiés, intervention rapide, prix compétitifs. Devis gratuit par téléphone ou WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CALL_LABEL = "Appelez maintenant";
const WA_MSG =
  "Bonjour All Services Pro, j'ai besoin d'une intervention (climatisation / électroménager). Pouvez-vous me rappeler ?";

function CallButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={`tel:${PHONE_TEL}`}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-base font-bold text-accent-foreground shadow-cta transition hover:brightness-105 active:scale-[0.98] ${className}`}
    >
      <Phone className="size-5" />
      {CALL_LABEL}
    </a>
  );
}

function WhatsAppButton({
  className = "",
  message = WA_MSG,
}: {
  className?: string;
  message?: string;
}) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 py-4 text-base font-bold text-whatsapp-foreground shadow-soft transition hover:brightness-105 active:scale-[0.98] ${className}`}
    >
      <MessageCircle className="size-5" />
      Contact WhatsApp
    </a>
  );
}

function Index() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-on-scroll");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-background pb-24 md:pb-0">
      <Header />
      <Hero />
      <Urgences />
      <Services />
      <Benefices />
      <Credibilite />
      <Process />
      <CtaFort />
      <Faq />
      <Contact />
      <Footer />
      <MobileBar />
      <FloatingActions />
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["Accueil", "#accueil"],
    ["Services", "#services"],
    ["Nos avantages", "#avantages"],
    ["Notre méthode", "#methode"],
    ["FAQ", "#faq"],
    ["Contact", "#contact"],
  ];
  return (
    <header className="site-header sticky top-0 z-50 border-b border-border/70 bg-background/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 lg:px-6">
        <a href="#accueil" className="group flex shrink-0 items-center gap-3" aria-label="All Services Pro, accueil" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark grid size-11 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/20 transition-transform group-hover:-rotate-6">
            <Snowflake className="size-6" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-lg font-bold tracking-tight text-primary-deep">ALL SERVICES <span className="text-accent">PRO</span></span>
            <span className="block text-[10px] font-bold uppercase tracking-[.2em] text-muted-foreground">Confort · Dépannage · Maintenance</span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {links.map(([label, href]) => (
            <a key={href} href={href} className="nav-link text-[13px] font-bold text-primary-deep/75 transition-colors hover:text-accent">{label}</a>
          ))}
        </nav>
        <div className="hidden items-center gap-4 lg:flex">
          <a href={`tel:${PHONE_TEL}`} className="flex flex-col items-end leading-tight text-primary-deep transition-colors hover:text-accent">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Une urgence ?</span>
            <span className="text-sm font-extrabold">{PHONE_DISPLAY}</span>
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-extrabold text-accent-foreground shadow-cta transition-all hover:-translate-y-0.5 hover:brightness-105">
            Devis gratuit <ArrowUpRight className="size-4" />
          </a>
        </div>
        <button type="button" aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)} className="grid size-11 place-items-center rounded-xl border border-border text-primary-deep transition hover:bg-secondary lg:hidden">
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {menuOpen && (
        <nav className="mobile-nav border-t border-border bg-background px-4 py-4 shadow-xl lg:hidden" aria-label="Navigation mobile">
          <div className="mx-auto grid max-w-7xl gap-1">
            {links.map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)} className="rounded-lg px-4 py-3 text-sm font-bold text-primary-deep transition hover:bg-secondary hover:text-accent">{label}</a>
            ))}
            <a href="#contact" onClick={() => setMenuOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 font-bold text-accent-foreground">Demander un devis <ArrowUpRight className="size-4" /></a>
          </div>
        </nav>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="accueil" className="surface-hero hero-section relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-2 md:items-center md:py-20">
        <div className="text-primary-foreground">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent/20 px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-accent">
            <Zap className="size-4" />
            Urgence clim & électroménager
          </span>
          <h1 className="mt-5 text-4xl font-bold leading-[1.1] md:text-5xl">
            Clim en panne ? Un technicien chez vous aujourd'hui.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-primary-foreground/85 md:text-lg">
            Installation, réparation et entretien de climatisation, réparation
            d'électroménager et maintenance générale. Techniciens qualifiés,
            intervention rapide, prix clairs.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <CallButton />
            <WhatsAppButton />
          </div>
          <ul className="mt-8 grid gap-3 text-sm text-primary-foreground/85 sm:grid-cols-3">
            {[
              { icon: Clock, text: "Réponse en moins de 30 min" },
              { icon: MapPin, text: "Intervention locale" },
              { icon: ShieldCheck, text: "Travail garanti" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2">
                <Icon className="size-4 text-accent" />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <img
            src={heroImg}
            width={1536}
            height={1024}
            alt="Technicien All Services Pro installant une climatisation murale"
            className="w-full rounded-2xl object-cover shadow-soft"
          />
          <div className="absolute -bottom-5 left-4 rounded-xl bg-card px-4 py-3 shadow-soft">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Devis par téléphone
            </p>
            <p className="font-display text-lg font-bold text-primary-deep">
              Gratuit & sans engagement
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const urgences = [
  {
    icon: Thermometer,
    title: "Clim qui ne refroidit plus",
    text: "Il fait 40 °C et l'air sort tiède ? On diagnostique et on répare vite.",
  },
  {
    icon: AlertTriangle,
    title: "Panne totale",
    text: "Appareil qui ne démarre plus, disjoncte ou fait du bruit : ne forcez pas.",
  },
  {
    icon: Droplets,
    title: "Fuite d'eau ou mauvaises odeurs",
    text: "Écoulement, filtres encrassés, gaz insuffisant : intervention immédiate.",
  },
  {
    icon: CalendarCheck,
    title: "Besoin d'installer aujourd'hui",
    text: "Nouvelle clim, déménagement, local à équiper : pose rapide et propre.",
  },
];

function Urgences() {
  return (
    <section id="situations" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <div className="max-w-2xl reveal-on-scroll">
        <p className="text-sm font-bold uppercase tracking-wide text-accent">
          Vous êtes dans l'une de ces situations ?
        </p>
        <h2 className="mt-3 text-3xl font-bold text-primary-deep md:text-4xl">
          On règle le problème, pas dans une semaine : maintenant.
        </h2>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {urgences.map(({ icon: Icon, title, text }) => (
          <div
            key={title}
            className="premium-card reveal-on-scroll rounded-2xl border border-border bg-card p-6 shadow-soft"
          >
            <span className="grid size-11 place-items-center rounded-xl bg-accent/15 text-accent">
              <Icon className="size-5" />
            </span>
            <h3 className="mt-4 text-lg font-bold text-primary-deep">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <CallButton />
        <WhatsAppButton />
      </div>
    </section>
  );
}

const services = [
  {
    icon: Snowflake,
    title: "Installation climatisation",
    text: "Split, multi-split, pose murale soignée, mise en service et conseils réglages.",
    image: heroImg,
  },
  {
    icon: Wrench,
    title: "Réparation climatisation",
    text: "Diagnostic, recharge de gaz, cartes électroniques, compresseur, fuites.",
    image: reparationClimImg,
  },
  {
    icon: Droplets,
    title: "Entretien climatisation",
    text: "Nettoyage filtres et circuits, contrôle complet, contrats annuels.",
    image: entretienClimImg,
  },
  {
    icon: WashingMachine,
    title: "Réparation électroménager",
    text: "Lave-linge, réfrigérateur, four, lave-vaisselle : réparation à domicile.",
    image: electroImg,
  },
  {
    icon: Hammer,
    title: "Maintenance générale",
    text: "Petits travaux, électricité, plomberie légère, entretien de locaux.",
    image: maintenanceImg,
  },
];

function Services() {
  return (
    <section id="services" className="bg-secondary/60 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <h2 className="text-3xl font-bold text-primary-deep md:text-4xl">Nos services</h2>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Particuliers et entreprises. Un seul numéro pour la clim,
          l'électroménager et la maintenance.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {services.map(({ icon: Icon, title, text, image }) => (
            <article
              key={title}
              className="service-card reveal-on-scroll overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
            >
              <img
                src={image}
                width={1024}
                height={768}
                loading="lazy"
                alt={title}
                className="h-40 w-full object-cover"
              />
              <div className="p-6">
                <span className="grid size-10 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-primary-deep">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
                <a
                  href="#contact"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-accent"
                >
                  <MessageCircle className="size-4" />
                  Demander un devis
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const benefices = [
  { icon: Zap, title: "Intervention rapide", text: "Urgences traitées en priorité, souvent le jour même." },
  { icon: BadgeCheck, title: "Techniciens qualifiés", text: "Des professionnels formés, outillés et équipés." },
  { icon: Clock, title: "Disponibilité étendue", text: "Du lundi au samedi, urgences possibles hors horaires." },
  { icon: Wallet, title: "Prix compétitifs", text: "Tarifs annoncés avant l'intervention. Pas de surprise." },
  { icon: MapPin, title: "Service local", text: "Nos équipes couvrent votre ville et ses environs." },
  { icon: ShieldCheck, title: "Travail garanti", text: "Pièces et main-d'œuvre garanties, suivi après passage." },
];

function Benefices() {
  return (
    <section id="avantages" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <h2 className="reveal-on-scroll text-3xl font-bold text-primary-deep md:text-4xl">
        Pourquoi nous faire confiance
      </h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {benefices.map(({ icon: Icon, title, text }) => (
          <div key={title} className="premium-card reveal-on-scroll flex gap-4 rounded-2xl border border-border bg-card p-5">
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <Icon className="size-5" />
            </span>
            <div>
              <h3 className="font-bold text-primary-deep">{title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Credibilite() {
  return (
    <section className="surface-band py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:items-center">
        <div className="text-primary-foreground">
          <h2 className="text-3xl font-bold md:text-4xl">
            Un service sérieux, du premier appel jusqu'à la remise en marche
          </h2>
          <p className="mt-4 text-primary-foreground/85">
            Nous travaillons pour des familles, des commerces, des bureaux et des
            résidences. Même méthode à chaque fois : diagnostic honnête, devis
            clair, intervention propre, et on ne repart pas sans que l'appareil
            fonctionne.
          </p>
          <ul className="mt-6 space-y-3">
            {[
              "Devis expliqué avant toute réparation",
              "Techniciens identifiables et ponctuels",
              "Pièces de qualité, factures fournies",
              "Contrats d'entretien pour les professionnels",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 text-primary-foreground/90">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { k: "30 min", v: "Délai de réponse moyen" },
            { k: "6j/7", v: "Disponibilité" },
            { k: "100%", v: "Devis avant travaux" },
            { k: "Local", v: "Équipes dans votre ville" },
          ].map(({ k, v }) => (
            <div key={k} className="rounded-2xl bg-card p-5 text-center shadow-soft">
              <p className="font-display text-2xl font-bold text-primary">{k}</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                {v}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const etapes = [
  {
    icon: PhoneCall,
    title: "1. Vous appelez",
    text: "Expliquez la panne en deux minutes par téléphone ou WhatsApp.",
  },
  {
    icon: CalendarCheck,
    title: "2. On fixe le passage",
    text: "Créneau rapide, souvent le jour même en cas d'urgence.",
  },
  {
    icon: Wrench,
    title: "3. Diagnostic + devis",
    text: "Le technicien contrôle sur place et annonce le prix avant de commencer.",
  },
  {
    icon: CheckCircle2,
    title: "4. Réparé et testé",
    text: "Intervention terminée, appareil testé devant vous, travail garanti.",
  },
];

function Process() {
  return (
    <section id="methode" className="mx-auto max-w-6xl px-4 py-16 md:py-20">
      <h2 className="reveal-on-scroll text-3xl font-bold text-primary-deep md:text-4xl">Comment ça marche</h2>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {etapes.map(({ icon: Icon, title, text }) => (
          <div key={title} className="premium-card reveal-on-scroll rounded-2xl border border-border bg-card p-6">
            <span className="grid size-11 place-items-center rounded-xl bg-accent/15 text-accent">
              <Icon className="size-5" />
            </span>
            <h3 className="mt-4 font-bold text-primary-deep">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CtaFort() {
  return (
    <section className="bg-accent/10 py-14">
      <div className="mx-auto max-w-3xl px-4 text-center">
        <h2 className="text-3xl font-bold text-primary-deep md:text-4xl">
          Une panne maintenant ? Ne restez pas dans la chaleur.
        </h2>
        <p className="mt-3 text-muted-foreground">
          Un appel suffit. On vous dit tout de suite quand on peut passer.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <CallButton />
          <WhatsAppButton />
        </div>
        <p className="mt-4 text-sm font-semibold text-primary-deep">{PHONE_DISPLAY}</p>
      </div>
    </section>
  );
}

const faq = [
  {
    q: "En combien de temps pouvez-vous intervenir ?",
    a: "Nous répondons en général en moins de 30 minutes et proposons un passage le jour même ou le lendemain. Les urgences (clim en panne, appareil qui disjoncte) passent en priorité.",
  },
  {
    q: "Combien coûte une intervention ?",
    a: "Le diagnostic est annoncé à l'avance et le devis est donné avant toute réparation. Vous validez le prix, puis nous commençons. Aucun frais caché.",
  },
  {
    q: "Quelles zones couvrez-vous ?",
    a: "Nous intervenons localement, dans votre ville et ses environs proches. Indiquez votre quartier par WhatsApp : nous confirmons immédiatement la disponibilité.",
  },
  {
    q: "Intervenez-vous pour les entreprises ?",
    a: "Oui : commerces, bureaux, cafés, résidences. Nous proposons aussi des contrats d'entretien réguliers avec passages planifiés.",
  },
  {
    q: "Le travail est-il garanti ?",
    a: "Oui. Pièces et main-d'œuvre sont garanties, facture fournie, et nous restons joignables après l'intervention.",
  },
];

function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-16 md:py-20">
      <h2 className="reveal-on-scroll text-3xl font-bold text-primary-deep md:text-4xl">Questions fréquentes</h2>
      <div className="mt-8 divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
        {faq.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q}>
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold text-primary-deep"
              >
                {item.q}
                {isOpen ? (
                  <Minus className="size-5 shrink-0 text-accent" />
                ) : (
                  <Plus className="size-5 shrink-0 text-accent" />
                )}
              </button>
              {isOpen && (
                <p className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({
    nom: "",
    tel: "",
    ville: "",
    besoin: "Réparation climatisation",
    message: "",
  });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [
      `Demande de devis — All Services Pro`,
      `Nom : ${form.nom}`,
      `Téléphone : ${form.tel}`,
      `Ville : ${form.ville}`,
      `Besoin : ${form.besoin}`,
      form.message ? `Détails : ${form.message}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappLink(text), "_blank");
  };

  return (
    <section id="contact" className="bg-secondary/60 py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-primary-deep md:text-4xl">Nous contacter</h2>
          <p className="mt-3 text-muted-foreground">
            Le plus rapide reste l'appel. Sinon, écrivez-nous : nous répondons vite.
          </p>
          <div className="mt-8 space-y-3">
            <a
              href={`tel:${PHONE_TEL}`}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-accent/15 text-accent">
                <Phone className="size-5" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Téléphone
                </span>
                <span className="font-display text-lg font-bold text-primary-deep">
                  {PHONE_DISPLAY}
                </span>
              </span>
            </a>
            <a
              href={whatsappLink(WA_MSG)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <span className="grid size-11 place-items-center rounded-xl bg-whatsapp/15 text-whatsapp">
                <MessageCircle className="size-5" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  WhatsApp
                </span>
                <span className="font-display text-lg font-bold text-primary-deep">
                  Écrire maintenant
                </span>
              </span>
            </a>
            <div className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5">
              <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                <Mail className="size-5" />
              </span>
              <span>
                <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  E-mail
                </span>
                <span className="font-semibold text-primary-deep">{EMAIL}</span>
              </span>
            </div>
          </div>
        </div>

        <form
          onSubmit={submit}
          className="premium-card reveal-on-scroll rounded-2xl border border-border bg-card p-6 shadow-soft"
        >
          <h3 className="text-xl font-bold text-primary-deep">Demander un devis gratuit</h3>
          <div className="mt-5 space-y-4">
            <Field
              label="Nom"
              value={form.nom}
              onChange={(v) => setForm({ ...form, nom: v })}
              placeholder="Votre nom"
              required
            />
            <Field
              label="Téléphone"
              type="tel"
              value={form.tel}
              onChange={(v) => setForm({ ...form, tel: v })}
              placeholder="06 00 00 00 00"
              required
            />
            <Field
              label="Ville / quartier"
              value={form.ville}
              onChange={(v) => setForm({ ...form, ville: v })}
              placeholder="Ex. Casablanca, Maârif"
            />
            <label className="block">
              <span className="text-sm font-semibold text-primary-deep">Besoin</span>
              <select
                value={form.besoin}
                onChange={(e) => setForm({ ...form, besoin: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              >
                {services.map((s) => (
                  <option key={s.title}>{s.title}</option>
                ))}
                <option>Urgence — autre</option>
              </select>
            </label>
            <label className="block">
              <span className="text-sm font-semibold text-primary-deep">
                Décrivez la panne (optionnel)
              </span>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={3}
                placeholder="La clim ne refroidit plus depuis hier…"
                className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
              />
            </label>
            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 font-bold text-accent-foreground shadow-cta transition hover:brightness-105"
            >
              <MessageCircle className="size-5" />
              Envoyer ma demande
            </button>
            <p className="text-center text-xs text-muted-foreground">
              Votre demande s'ouvre dans WhatsApp, prête à envoyer.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold text-primary-deep">{label}</span>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-ring"
      />
    </label>
  );
}

function Footer() {
  return (
    <footer id="footer" className="site-footer border-t border-border bg-background py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p className="font-display font-bold text-primary-deep">
          All Services Pro — Climatisation, électroménager, maintenance
        </p>
        <p>Interventions locales au Maroc · {PHONE_DISPLAY}</p>
      </div>
    </footer>
  );
}

function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-border bg-background/95 p-3 backdrop-blur md:hidden">
      <a
        href={`tel:${PHONE_TEL}`}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent py-3 font-bold text-accent-foreground"
      >
        <Phone className="size-5" />
        Appeler
      </a>
      <a
        href={whatsappLink(WA_MSG)}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-whatsapp py-3 font-bold text-whatsapp-foreground"
      >
        <MessageCircle className="size-5" />
        WhatsApp
      </a>
    </div>
  );
}

function FloatingActions() {
  return (
    <div className="floating-actions fixed bottom-24 right-4 z-40 flex flex-col gap-3 md:bottom-7 md:right-7">
      <a href={whatsappLink(WA_MSG)} target="_blank" rel="noreferrer" aria-label="Contacter All Services Pro sur WhatsApp" className="floating-whatsapp grid size-14 place-items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-xl transition-all hover:-translate-y-1 hover:scale-105">
        <MessageCircle className="size-6" />
      </a>
      <a href="#accueil" aria-label="Retour en haut" className="grid size-11 place-items-center rounded-full border border-border bg-card text-primary-deep shadow-lg transition-all hover:-translate-y-1 hover:bg-primary hover:text-primary-foreground">
        <ArrowUp className="size-5" />
      </a>
    </div>
  );
}
