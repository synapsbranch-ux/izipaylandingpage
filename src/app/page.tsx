"use client";

import Image from "next/image";
import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";

type NavItem = {
  label: string;
  href: string;
};

type RailItem = {
  label: string;
  icon?: string;
};

type FlowStep = {
  title: string;
  detail: string;
  tag: string;
};

type ShowcaseItem = {
  key: "checkout" | "dashboard" | "cashout";
  title: string;
  intro: string;
  image: string;
  alt: string;
  bullets: string[];
};

type TrustSignal = {
  title: string;
  detail: string;
};

type Plan = {
  name: string;
  profile: string;
  bullets: string[];
};

type RevealVariant = "fade-up" | "fade-right" | "scale-in";

type RevealProps = {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
  delay?: number;
  stagger?: boolean;
  id?: string;
};

const navItems: NavItem[] = [
  { label: "Produit", href: "#produit" },
  { label: "Marchands", href: "#marchands" },
  { label: "Developpeurs", href: "#developpeurs" },
  { label: "Securite", href: "#securite" },
  { label: "Tarifs", href: "#tarifs" },
  { label: "Contact", href: "#contact" },
];

const railItems: RailItem[] = [
  { label: "Mobile Money", icon: "/assets/moncash.png" },
  { label: "NatCash", icon: "/assets/natcash.png" },
  { label: "Visa", icon: "/assets/visa-logo-visa-icon-transparent-free-png.png" },
  { label: "Mastercard", icon: "/assets/Mastercard-logo.png" },
];

const manualPain = [
  "Ventes sociales sans checkout central.",
  "Preuves de paiement envoyees en capture d ecran.",
  "Validation manuelle et rapprochement lent.",
];

const automatedFlow = [
  "Checkout unique multi-methode.",
  "Validation instantanee et notification webhook.",
  "Ledger et cashout dans le meme flux.",
];

const flowSteps: FlowStep[] = [
  {
    title: "Session de paiement",
    detail: "Un seul point d entree pour toutes les methodes.",
    tag: "Session ouverte",
  },
  {
    title: "Routage intelligent",
    detail: "Selection du rail et controle de risque.",
    tag: "Rail selectionne",
  },
  {
    title: "Webhook + cashout",
    detail: "Statut synchro, reconciliation et retrait.",
    tag: "Operation bouclee",
  },
];

const showcaseItems: ShowcaseItem[] = [
  {
    key: "checkout",
    title: "Checkout unifie",
    intro: "Une page de paiement claire pour convertir plus vite.",
    image: "/assets/mobile-checkout-mockup-izipay-ayiti-peyem-moncash-natcash-card-bank-transfer.png",
    alt: "Apercu checkout izipay ayiti",
    bullets: [
      "Choix de methode dans un seul flux",
      "Experience mobile first",
    ],
  },
  {
    key: "dashboard",
    title: "Cockpit marchand",
    intro: "Pilotage des ventes et des flux financiers depuis une seule interface.",
    image: "/assets/merchant-dashboard-mockup-izipay-ayiti-peyem-payments-cashout-analytics.png",
    alt: "Apercu dashboard marchand izipay ayiti",
    bullets: [
      "Suivi des transactions en direct",
      "Vue centralisee des soldes",
    ],
  },
  {
    key: "cashout",
    title: "Transactions et cashout",
    intro: "Reconciliation fiable et retrait simplifie.",
    image: "/assets/11-izipay-payment-success-mobile-screen.png",
    alt: "Apercu transaction et cashout izipay ayiti",
    bullets: [
      "Journal transactionnel coherent",
      "Demande de retrait en quelques etapes",
    ],
  },
];

const devSignals = [
  "API REST claire",
  "Webhooks fiables",
  "Sandbox de test",
  "Evenements transactionnels",
];

const trustSignals: TrustSignal[] = [
  { title: "KYC/KYB marchand", detail: "Verification avant activation." },
  { title: "Fraud detection", detail: "Regles de risque en continu." },
  { title: "Tokenization + ledger", detail: "Protection des donnees et tracabilite." },
];

const plans: Plan[] = [
  {
    name: "Starter",
    profile: "Pour petits marchands",
    bullets: ["Checkout simple", "Paiements Mobile Money"],
  },
  {
    name: "Pro",
    profile: "Pour marchands en croissance",
    bullets: ["API", "Cashout avance"],
  },
  {
    name: "Developer / Platform",
    profile: "Pour plateformes et integrateurs",
    bullets: ["Webhooks", "Sandbox de test"],
  },
];

const waitlistRoles = [
  { value: "merchant", label: "Marchand" },
  { value: "developer", label: "Developpeur" },
  { value: "partner", label: "Partenaire" },
];

function cn(...classes: Array<string | undefined | null | false>) {
  return classes.filter(Boolean).join(" ");
}

function Reveal({
  children,
  className,
  variant = "fade-up",
  delay = 0,
  stagger = false,
  id,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      id={id}
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      data-variant={variant}
      data-stagger={stagger ? "true" : "false"}
      className={cn("reveal", visible && "is-visible", className)}
    >
      {children}
    </div>
  );
}

function DotList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-sm leading-6 text-slate-700">
          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionEyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex rounded-full bg-slate-100 px-4 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-slate-700 ring-1 ring-slate-200">
      {children}
    </p>
  );
}

export default function Home() {
  const [activeShowcase, setActiveShowcase] = useState<ShowcaseItem["key"]>("checkout");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState(waitlistRoles[0]?.value ?? "merchant");
  const [waitlistDone, setWaitlistDone] = useState(false);

  const activeProduct =
    showcaseItems.find((item) => item.key === activeShowcase) ?? showcaseItems[0];

  const submitWaitlist = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setWaitlistDone(true);
  };

  return (
    <div className="bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-6 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <Image src="/assets/logo.png" alt="Logo izipay ayiti" width={42} height={42} priority />
            <div>
              <p className="text-sm font-semibold text-slate-950">izipay ayiti</p>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">PEYEM</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="text-sm font-medium text-slate-600 transition hover:text-slate-950">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#produit"
              className="rounded-full px-4 py-2 text-sm font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-100"
            >
              Voir la demo
            </a>
            <a
              href="#waitlist"
              className="rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Rejoindre la liste attente
            </a>
          </div>

          <details className="relative md:hidden">
            <summary className="list-none rounded-full px-4 py-2 text-sm font-semibold text-slate-800 ring-1 ring-slate-200">
              Menu
            </summary>
            <div className="absolute right-0 mt-3 w-64 rounded-2xl border border-slate-200 bg-white p-4 shadow-md">
              <div className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <a key={item.href} href={item.href} className="text-sm font-medium text-slate-600 hover:text-slate-950">
                    {item.label}
                  </a>
                ))}
                <a
                  href="#waitlist"
                  className="mt-2 rounded-full bg-blue-600 px-4 py-2 text-center text-sm font-semibold text-white"
                >
                  Rejoindre la liste attente
                </a>
              </div>
            </div>
          </details>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden bg-white pb-16 pt-20 md:pb-20 md:pt-24">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[linear-gradient(to_bottom,#f8fafc,transparent)]" />
          <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8">
            <Reveal className="relative z-10">
              <SectionEyebrow>Infrastructure de paiement unifiee pour Haiti</SectionEyebrow>
              <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-slate-950 md:text-5xl">
                Acceptez les paiements en ligne en Haiti, avec une seule integration.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                Une seule integration pour accepter Mobile Money, cartes et virements dans un flux securise.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#waitlist"
                  className="inline-flex h-12 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Rejoindre la liste attente
                </a>
                <a
                  href="#produit"
                  className="inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold text-slate-700 ring-1 ring-slate-300 transition hover:bg-slate-100"
                >
                  Explorer la solution
                </a>
              </div>
            </Reveal>

            <Reveal variant="scale-in" delay={90} className="relative">
              <div className="relative rounded-[2rem] border border-slate-200 bg-slate-50 p-3 shadow-sm">
                <Image
                  src="/assets/hero-fintech-dashboard-checkout-izipay-ayiti-peyem-unified-payment-gateway-haiti.png"
                  alt="Apercu dashboard et checkout izipay ayiti"
                  width={1542}
                  height={873}
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full rounded-[1.35rem] object-cover"
                />
                <div className="absolute -left-5 top-5 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Status</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">Checkout actif</p>
                </div>
                <div className="absolute -bottom-5 right-5 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Webhook</p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">Transaction synchronisee</p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal variant="fade-right" delay={130} className="mt-12">
            <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 md:p-5">
                <div className="payment-marquee">
                  <div className="payment-track">
                    {[...railItems, ...railItems, ...railItems].map((item, index) => (
                      <div key={`${item.label}-${index}`} className="payment-pill">
                        {item.icon ? (
                          <Image src={item.icon} alt={item.label} width={84} height={26} className="h-6 w-auto object-contain" />
                        ) : (
                          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-700">{item.label}</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </section>

        <section id="marchands" className="bg-slate-50 py-20 md:py-24">
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
            <Reveal>
              <SectionEyebrow>Probleme et resultat</SectionEyebrow>
              <h2 className="mt-5 max-w-3xl text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                Le paiement en ligne en Haiti est encore trop manuel.
              </h2>
            </Reveal>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              <Reveal className="rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-sm" stagger>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose-600">Avant</p>
                <h3 className="mt-3 text-xl font-semibold text-slate-950">Flux fragmente</h3>
                <div className="mt-6 grid gap-4">
                  <DotList items={manualPain} />
                </div>
                <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-2">
                  <Image
                    src="/assets/illustration-probleme-paiements-manuels-social-commerce-haiti.png"
                    alt="Probleme de paiements manuels en commerce social"
                    width={1344}
                    height={768}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="h-52 w-full rounded-xl object-cover"
                  />
                </div>
              </Reveal>

              <Reveal variant="fade-right" delay={90} className="rounded-[1.75rem] border border-blue-100 bg-blue-600 p-7 text-white shadow-sm" stagger>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">Apres</p>
                <h3 className="mt-3 text-xl font-semibold">Flux automatise</h3>
                <p className="mt-2 text-sm text-blue-100">
                  Un flux automatise remplace les validations manuelles.
                </p>
                <div className="mt-6 grid gap-4">
                  <ul className="space-y-3">
                    {automatedFlow.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm leading-6 text-blue-50">
                        <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mt-6 rounded-2xl border border-blue-400/50 bg-blue-500 p-2">
                  <Image
                    src="/assets/illustration-hub-paiement-unifie-izipay-ayiti-peyem.png"
                    alt="Hub de paiement unifie"
                    width={1344}
                    height={768}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="h-52 w-full rounded-xl object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="produit" className="bg-white py-20 md:py-24">
          <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <Reveal>
              <SectionEyebrow>Orchestration Engine</SectionEyebrow>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                Une infrastructure unique pour orchestrer tous vos paiements.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                Trois etapes claires: initier, router, confirmer.
              </p>

              <ol className="mt-8 grid gap-3">
                {flowSteps.map((step) => (
                  <li key={step.title} className="relative rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{step.title}</p>
                        <p className="mt-1 text-sm text-slate-600">{step.detail}</p>
                      </div>
                      <span className="shrink-0 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200">
                        {step.tag}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal variant="scale-in" delay={120}>
              <div className="rounded-[1.9rem] border border-slate-200 bg-slate-50 p-3 shadow-sm">
                <Image
                  src="/assets/hero-fintech-dashboard-checkout-izipay-ayiti-peyem-unified-payment-gateway-haiti.png"
                  alt="Visualisation de l'orchestration de paiement"
                  width={1542}
                  height={873}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-auto w-full rounded-2xl object-cover"
                />
              </div>
              <p className="mt-4 text-sm text-slate-600">Validation, webhook et cashout dans un seul flux.</p>
            </Reveal>
          </div>
        </section>

        <section className="bg-slate-50 py-20 md:py-24">
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
            <Reveal>
              <SectionEyebrow>Product cockpit</SectionEyebrow>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                Un cockpit produit clair pour les operations marchandes.
              </h2>
            </Reveal>

            <div className="mt-8 flex flex-wrap gap-2">
              {showcaseItems.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveShowcase(item.key)}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-semibold transition",
                    activeShowcase === item.key
                      ? "bg-slate-950 text-white"
                      : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100",
                  )}
                >
                  {item.title}
                </button>
              ))}
            </div>

            <Reveal variant="fade-up" delay={80} className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[1.8rem] border border-slate-200 bg-white p-3 shadow-sm">
                <Image
                  src={activeProduct.image}
                  alt={activeProduct.alt}
                  width={1338}
                  height={768}
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="h-[24rem] w-full rounded-2xl object-cover md:h-[28rem]"
                />
              </div>
              <div className="rounded-[1.8rem] border border-slate-200 bg-white p-7 shadow-sm">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Focus produit</p>
                <h3 className="mt-3 text-2xl font-semibold text-slate-950">{activeProduct.title}</h3>
                <p className="mt-3 text-base text-slate-600">{activeProduct.intro}</p>
                <div className="mt-6">
                  <DotList items={activeProduct.bullets} />
                </div>
                <a
                  href="#waitlist"
                  className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Demander un acces
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        <section id="developpeurs" className="bg-white py-20 md:py-24">
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <Reveal className="rounded-[1.8rem] border border-slate-200 bg-slate-950 p-7 text-white shadow-sm">
                <SectionEyebrow>Developpeurs</SectionEyebrow>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight md:text-4xl">
                  Une API simple pour aller vite.
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-slate-300">API claire, webhooks fiables, sandbox pre-production.</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {devSignals.map((item) => (
                    <li key={item} className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-100">
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-2xl border border-slate-700 bg-slate-900 p-4 text-sm text-slate-100">
                  <pre className="overflow-x-auto">
                    <code>{`const payment = await izipay.payments.create({
  amount: 2500,
  currency: "HTG",
  method: "mobile_money",
  customer: { phone: "+509..." }
});`}</code>
                  </pre>
                </div>
              </Reveal>

              <Reveal id="securite-block" variant="fade-right" delay={80} className="rounded-[1.8rem] border border-slate-200 bg-slate-50 p-7 shadow-sm">
                <div id="securite" className="relative -top-24" />
                <SectionEyebrow>Securite</SectionEyebrow>
                <h3 className="mt-5 text-2xl font-semibold tracking-tight text-slate-950">
                  Securite, conformite et confiance integrees.
                </h3>
                <p className="mt-3 text-base leading-7 text-slate-600">
                  izipay est concu pour proteger chaque transaction et standardiser la verification marchande.
                </p>
                <div className="mt-6 space-y-3">
                  {trustSignals.map((signal) => (
                    <div key={signal.title} className="rounded-2xl border border-slate-200 bg-white p-4">
                      <p className="text-sm font-semibold text-slate-900">{signal.title}</p>
                      <p className="mt-1 text-sm text-slate-600">{signal.detail}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-2">
                  <Image
                    src="/assets/illustration-securite-fintech-izipay-ayiti-peyem-transactions-conformes-protegees.png"
                    alt="Illustration securite fintech"
                    width={1344}
                    height={768}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="h-48 w-full rounded-xl object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        <section className="bg-slate-50 py-20 md:py-24">
          <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
            <Reveal variant="scale-in">
              <div className="rounded-[1.8rem] border border-slate-200 bg-white p-3 shadow-sm">
                <Image
                  src="/assets/09-izipay-diaspora-payment-to-haiti.png"
                  alt="Paiement diaspora vers Haiti"
                  width={1344}
                  height={768}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="h-[18rem] w-full rounded-2xl object-cover md:h-[22rem]"
                />
              </div>
            </Reveal>
            <Reveal variant="fade-right" delay={70}>
              <SectionEyebrow>Impact diaspora</SectionEyebrow>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                Permettre a la diaspora de payer directement en Haiti.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-slate-600">
                Paiement international simple pour acheter en Haiti.
              </p>
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <DotList
                  items={[
                    "Paiement international dans le meme checkout",
                    "Notification marchande en temps reel",
                  ]}
                />
              </div>
            </Reveal>
          </div>
        </section>

        <section id="tarifs" className="bg-white py-20 md:py-24">
          <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
            <Reveal>
              <SectionEyebrow>Plans de lancement</SectionEyebrow>
              <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">
                Lancez vos paiements avec izipay.
              </h2>
            </Reveal>

            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {plans.map((plan, index) => (
                <Reveal
                  key={plan.name}
                  delay={index * 70}
                  className="rounded-[1.65rem] border border-slate-200 bg-slate-50 p-6 shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">{plan.profile}</p>
                  <h3 className="mt-2 text-xl font-semibold text-slate-950">{plan.name}</h3>
                  <div className="mt-5">
                    <DotList items={plan.bullets} />
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal id="waitlist" delay={90} className="mt-10 rounded-[1.9rem] border border-slate-200 bg-slate-950 p-7 text-white shadow-sm">
              <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <SectionEyebrow>Acces anticipe</SectionEyebrow>
                  <h3 className="mt-5 text-2xl font-semibold">Rejoignez la nouvelle generation du paiement numerique haitien.</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    Les tarifs finaux seront communiques lors du lancement officiel. Inscrivez-vous pour recevoir les
                    informations produit en priorite.
                  </p>
                </div>

                <form onSubmit={submitWaitlist} className="rounded-2xl border border-slate-700 bg-slate-900 p-5">
                  <label htmlFor="waitlist-email" className="text-sm font-semibold text-slate-100">
                    Email professionnel
                  </label>
                  <input
                    id="waitlist-email"
                    type="email"
                    required
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setWaitlistDone(false);
                    }}
                    placeholder="vous@entreprise.ht"
                    className="mt-2 h-11 w-full rounded-xl border border-slate-600 bg-slate-950 px-3 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500"
                  />

                  <label htmlFor="waitlist-role" className="mt-4 block text-sm font-semibold text-slate-100">
                    Profil
                  </label>
                  <select
                    id="waitlist-role"
                    value={role}
                    onChange={(event) => {
                      setRole(event.target.value);
                      setWaitlistDone(false);
                    }}
                    className="mt-2 h-11 w-full rounded-xl border border-slate-600 bg-slate-950 px-3 text-sm text-white outline-none transition focus:border-blue-500"
                  >
                    {waitlistRoles.map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>

                  <button
                    type="submit"
                    className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-full bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Demander un acces
                  </button>
                  <a
                    href="mailto:contact@izipay.ht"
                    className="mt-3 inline-flex h-11 w-full items-center justify-center rounded-full px-5 text-sm font-semibold text-slate-200 ring-1 ring-slate-600 transition hover:bg-slate-800"
                  >
                    Contacter equipe
                  </a>

                  <p className={cn("mt-4 text-xs", waitlistDone ? "text-emerald-300" : "text-slate-400")}>
                    {waitlistDone
                      ? "Demande enregistree. L'equipe reviendra vers vous."
                      : "Formulaire front-only: aucune donnee n est envoyee a un backend pour cette version."}
                  </p>
                </form>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-slate-200 bg-white py-12">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <Image src="/assets/logo.png" alt="Logo izipay ayiti" width={38} height={38} />
              <div>
                <p className="text-sm font-semibold text-slate-950">izipay ayiti</p>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">PEYEM</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-7 text-slate-600">
              Passerelle de paiement unifiee pour les marchands haitiens: checkout, API, securite et operations dans une
              seule infrastructure.
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-900">Produit</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li><a href="#produit" className="hover:text-slate-950">Orchestration</a></li>
              <li><a href="#marchands" className="hover:text-slate-950">Marchands</a></li>
              <li><a href="#tarifs" className="hover:text-slate-950">Plans</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-900">Developpeurs</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li><a href="#developpeurs" className="hover:text-slate-950">API</a></li>
              <li><a href="#developpeurs" className="hover:text-slate-950">Webhooks</a></li>
              <li><a href="#waitlist" className="hover:text-slate-950">Sandbox</a></li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-slate-900">Entreprise</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              <li><a href="#securite" className="hover:text-slate-950">Securite</a></li>
              <li><a href="#contact" className="hover:text-slate-950">Contact</a></li>
              <li><a href="#waitlist" className="hover:text-slate-950">Liste attente</a></li>
            </ul>
          </div>
        </div>
        <div className="mx-auto mt-10 w-full max-w-7xl px-6 lg:px-8">
          <p className="border-t border-slate-200 pt-6 text-sm text-slate-500">
            © 2026 izipay ayiti / PEYEM. Tous droits reserves.
          </p>
        </div>
      </footer>
    </div>
  );
}

