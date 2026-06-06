'use client'

import { useState } from 'react'
import {
  ArrowRight,
  Check,
  Sparkles,
  Utensils,
  MapPin,
  Wallet,
  Star,
  Mail,
} from 'lucide-react'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

/* ──────────────────────────────────────────────────────────────────────────
   Landing — Mesa em Dobro
   Reprodução fiel da versão Lovable.
   ────────────────────────────────────────────────────────────────────────── */

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <HowItWorks />
      <SavingsSection />
      <RestaurantsShowcase />
      <WhySubscribe />
      <AppPreview />
      <Testimonials />
      <Faq />
      <FinalCta />
      <Footer />
    </div>
  )
}

/* ─── Navigation ──────────────────────────────────────────────────────── */

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="/" className="flex items-center gap-2">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-passport text-primary-foreground">
            <span className="font-display text-sm">M</span>
          </span>
          <span className="font-display text-lg tracking-tight">Mesa em Dobro</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
          <a href="#como-funciona" className="transition-colors hover:text-foreground">Como funciona</a>
          <a href="#restaurantes" className="transition-colors hover:text-foreground">Restaurantes</a>
          <a href="#assinatura" className="transition-colors hover:text-foreground">Assinatura</a>
          <a href="#faq" className="transition-colors hover:text-foreground">Dúvidas</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href="#" className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline">
            Entrar
          </a>
          <a
            href="#interesse"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3.5 py-2 text-sm font-medium text-foreground shadow-card transition-transform hover:-translate-y-0.5"
          >
            <Sparkles className="h-3.5 w-3.5 text-gold" />
            Quero ser avisado
          </a>
        </div>
      </div>
    </header>
  )
}

/* ─── Hero ────────────────────────────────────────────────────────────── */

function Hero() {
  return (
    <section id="interesse" className="relative overflow-hidden">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-passport opacity-20 blur-3xl" />
      <div className="pointer-events-none absolute right-[-10%] top-40 h-[320px] w-[320px] rounded-full bg-gradient-gold opacity-20 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-20 pt-14 md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:pb-28 md:pt-20">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <Sparkles className="h-3 w-3 text-gold" />
            Clube gastronômico
          </span>

          <h1 className="mt-6 font-display text-[44px] leading-[1.05] tracking-tight text-foreground md:text-[64px]">
            Seu próximo jantar pode custar{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[oklch(0.55_0.18_25)] to-gold bg-clip-text text-transparent">
                metade do preço.
              </span>
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
            Mesa em Dobro é o clube de descoberta gastronômica da sua cidade. Assine uma vez,
            jante o ano inteiro nos restaurantes mais bem selecionados — e ganhe o segundo
            prato por nossa conta.
          </p>

          <div className="mt-8">
            <InterestForm />
          </div>

          <ul className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-gold" /> Sem fidelidade</li>
            <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-gold" /> Cancele quando quiser</li>
            <li className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-gold" /> Restaurantes curados</li>
          </ul>
        </div>

        {/* visual: phone frame + ambient food image */}
        <div className="relative mx-auto flex w-full max-w-md items-center justify-center">
          <div className="absolute inset-0 -z-10 overflow-hidden rounded-[40px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/landing-hero.jpg" alt="" className="h-full w-full object-cover opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-tr from-background via-background/50 to-transparent" />
          </div>
          <PhoneMockup />
        </div>
      </div>
    </section>
  )
}

function ProgressBar({ value, max, tone = 'gold' }: { value: number; max: number; tone?: 'gold' | 'light' }) {
  const pct = Math.min(100, Math.round((value / max) * 100))
  return (
    <div className={`h-1.5 w-full overflow-hidden rounded-full ${tone === 'gold' ? 'bg-white/15' : 'bg-muted'}`}>
      <div
        className={`h-full rounded-full transition-all duration-700 ${tone === 'gold' ? 'bg-gradient-gold' : 'bg-primary'}`}
        style={{ width: `${pct}%` }}
      />
    </div>
  )
}

function JourneyHeroCard({ visited, total }: { visited: number; total: number }) {
  const year = new Date().getFullYear()
  const pct = Math.round((visited / total) * 100)
  return (
    <div className="group relative mx-5 mt-2 block overflow-hidden rounded-3xl bg-gradient-passport p-6 text-primary-foreground shadow-hero">
      {/* Subtle gold orbs */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gradient-gold opacity-20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-12 h-44 w-44 rounded-full bg-gradient-gold opacity-10 blur-3xl" />

      <div className="relative">
        <div className="flex items-center justify-between">
          <span className="text-[11px] uppercase tracking-[0.25em] text-white/60">Sua jornada {year}</span>
          <span className="rounded-full border border-white/20 px-2.5 py-0.5 text-[10px] uppercase tracking-widest text-white/80">
            Membro
          </span>
        </div>

        <div className="mt-6 flex items-end gap-3">
          <span className="font-display text-6xl leading-none">{visited}</span>
          <span className="pb-2 text-lg text-white/60">/ {total}</span>
        </div>
        <p className="mt-1 text-sm text-white/70">restaurantes descobertos</p>

        <div className="mt-5">
          <ProgressBar value={visited} max={total} tone="gold" />
          <div className="mt-2 flex items-center justify-between text-xs text-white/60">
            <span>{pct}% completo</span>
            <span>{total - visited} restam</span>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 text-sm font-medium text-white">
          Ver passaporte
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </div>
      </div>
    </div>
  )
}

function MiniCard({ img, name, cat }: { img: string; name: string; cat: string }) {
  return (
    <div className="w-[140px] shrink-0 overflow-hidden rounded-2xl bg-card shadow-card">
      <div className="aspect-square overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img} alt={name} className="h-full w-full object-cover" />
      </div>
      <div className="p-2.5">
        <p className="truncate font-display text-sm">{name}</p>
        <p className="text-[10px] text-muted-foreground">{cat}</p>
      </div>
    </div>
  )
}

function PhoneMockup() {
  return (
    <div className="relative w-[300px] rounded-[44px] border border-border bg-background p-3 shadow-hero md:w-[340px]">
      <div className="absolute left-1/2 top-3 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-black/80" />
      <div className="overflow-hidden rounded-[34px] bg-background">
        <div className="px-1 pb-2 pt-8">
          <p className="px-5 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Boa noite</p>
          <h3 className="px-5 font-display text-2xl">Olá, Lucas</h3>
          <div className="mt-2">
            <JourneyHeroCard visited={12} total={34} />
          </div>
          <div className="mt-5 px-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Em destaque</p>
            <h4 className="mt-1 font-display text-lg">Esta semana</h4>
          </div>
          <div className="mt-3 flex gap-3 overflow-hidden px-5 pb-5">
            <MiniCard img="/images/rest-1.jpg" name="Casa Bianca" cat="Italiana" />
            <MiniCard img="/images/rest-2.jpg" name="Salão Norte" cat="Autoral" />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─── Marquee / social proof ──────────────────────────────────────────── */

function Marquee() {
  const items = ['Pizza em Dobro', 'Hambúrguer em Dobro', 'Sushi em Dobro', 'Chopp em Dobro', 'Rodízio em Dobro', 'Sobremesa em Dobro']
  return (
    <section className="border-y border-border/60 bg-surface/60 py-6">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-5 text-sm text-muted-foreground">
        {items.map((it) => (
          <span key={it} className="flex items-center gap-2 font-display">
            <span className="h-1 w-1 rounded-full bg-gold" />
            {it}
          </span>
        ))}
      </div>
    </section>
  )
}

/* ─── How it works ────────────────────────────────────────────────────── */

function HowItWorks() {
  const steps = [
    { n: '01', t: 'Assine o clube', d: 'Pague uma vez e tenha acesso ao ano inteiro de descobertas.' },
    { n: '02', t: 'Escolha um restaurante', d: 'Navegue pela curadoria e encontre seu próximo lugar favorito.' },
    { n: '03', t: 'Use o benefício pelo app', d: 'Apresente o cupom digital na chegada. Sem burocracia.' },
    { n: '04', t: 'Economize de verdade', d: 'Ganhe o segundo prato por nossa conta. Toda vez.' },
  ]
  return (
    <section id="como-funciona" className="mx-auto max-w-6xl px-5 py-24">
      <SectionEyebrow>Como funciona</SectionEyebrow>
      <SectionTitle>Quatro passos entre você e a próxima descoberta.</SectionTitle>

      <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {steps.map((s) => (
          <div
            key={s.n}
            className="group rounded-3xl border border-border bg-card p-6 shadow-card transition-transform hover:-translate-y-1"
          >
            <span className="font-display text-sm text-gold">{s.n}</span>
            <h3 className="mt-3 font-display text-xl text-foreground">{s.t}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── Savings ─────────────────────────────────────────────────────────── */

function SavingsSection() {
  const items = [
    { label: 'Pizza Napolitana', saving: 89, ctx: 'Forno Vivo · jantar para 2' },
    { label: 'Hambúrguer artesanal', saving: 52, ctx: 'Brasa & Co · almoço de sábado' },
    { label: 'Rodízio japonês', saving: 119, ctx: 'Midori · noite especial' },
    { label: 'Menu degustação', saving: 184, ctx: 'Salão Norte · 4 etapas' },
  ]
  return (
    <section className="relative overflow-hidden bg-gradient-passport py-24 text-primary-foreground">
      <div className="pointer-events-none absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-gradient-gold opacity-20 blur-3xl" />
      <div className="pointer-events-none absolute -left-20 bottom-0 h-[320px] w-[320px] rounded-full bg-gradient-gold opacity-10 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-5">
        <span className="text-[11px] uppercase tracking-[0.25em] text-white/60">A conta no fim do mês</span>
        <h2 className="mt-3 max-w-3xl font-display text-4xl leading-tight md:text-5xl">
          Cada saída paga um pedaço da sua assinatura.
        </h2>
        <p className="mt-4 max-w-xl text-white/70">
          Veja quanto nossos sócios economizam em uma única refeição. Multiplique por um ano de descobertas.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((it) => (
            <div
              key={it.label}
              className="rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-transform hover:-translate-y-1"
            >
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Economia média</p>
              <p className="mt-3 font-display text-5xl text-gold">
                <span className="text-2xl text-gold/70">R$</span>{it.saving}
              </p>
              <p className="mt-4 font-display text-base text-white">{it.label}</p>
              <p className="mt-1 text-xs text-white/60">{it.ctx}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Restaurants showcase ────────────────────────────────────────────── */

const restaurants = [
  { id: 'casa-bianca', name: 'Casa Bianca', category: 'Italiana', cover: '/images/rest-1.jpg', rating: 4.8, benefit: 'Compre um prato principal, ganhe o segundo por nossa conta.' },
  { id: 'salao-norte', name: 'Salão Norte', category: 'Contemporânea', cover: '/images/rest-2.jpg', rating: 4.7, benefit: 'Menu degustação de 4 etapas: o segundo convidado é cortesia.' },
  { id: 'midori', name: 'Midori Omakase', category: 'Japonesa', cover: '/images/rest-3.jpg', rating: 4.9, benefit: 'Compre um omakase, ganhe outro para acompanhar.' },
  { id: 'brasa-vermelha', name: 'Brasa Vermelha', category: 'Steakhouse', cover: '/images/rest-4.jpg', rating: 4.6, benefit: 'Bife ancho em dobro: peça um, leve dois.' },
  { id: 'forno-vivo', name: 'Forno Vivo', category: 'Pizzaria', cover: '/images/rest-5.jpg', rating: 4.5, benefit: 'Pizza inteira em dobro — leve duas, pague uma.' },
  { id: 'atelier-doce', name: 'Atelier Doce', category: 'Confeitaria', cover: '/images/rest-6.jpg', rating: 4.8, benefit: 'Sobremesa autoral em dobro acompanhada de café especial.' },
]

function RestaurantsShowcase() {
  return (
    <section id="restaurantes" className="mx-auto max-w-6xl px-5 py-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <SectionEyebrow>Curadoria</SectionEyebrow>
          <SectionTitle>Restaurantes que valem cada mesa.</SectionTitle>
        </div>
        <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
          Ver todos →
        </a>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((r) => (
          <RestaurantShowcaseCard key={r.id} cover={r.cover} name={r.name} category={r.category} benefit={r.benefit} rating={r.rating} />
        ))}
      </div>
    </section>
  )
}

function RestaurantShowcaseCard({ cover, name, category, benefit, rating }: { cover: string; name: string; category: string; benefit: string; rating: number }) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-border bg-card shadow-card transition-transform hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={cover} alt={name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-background/85 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-foreground backdrop-blur">
          {category}
        </span>
        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-background/85 px-2.5 py-1 text-[11px] font-medium text-foreground backdrop-blur">
          <Star className="h-3 w-3 fill-gold text-gold" />
          {rating}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-display text-xl text-foreground">{name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{benefit}</p>
        <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-gold">
          <Sparkles className="h-3 w-3" />
          Compre 1, ganhe 1
        </div>
      </div>
    </article>
  )
}

/* ─── Why subscribe ───────────────────────────────────────────────────── */

function WhySubscribe() {
  const items = [
    { icon: Utensils, t: 'Benefícios ilimitados', d: 'Use o clube quantas vezes quiser durante seu plano anual.' },
    { icon: Sparkles, t: 'Novos restaurantes sempre', d: 'Curadoria viva — toda semana, novas mesas para descobrir.' },
    { icon: Wallet, t: 'Economia o ano inteiro', d: 'A assinatura se paga sozinha em poucas saídas.' },
    { icon: MapPin, t: 'Tudo pelo aplicativo', d: 'Sem cupom de papel, sem código complicado. Mostre, jante, economize.' },
  ]
  return (
    <section id="assinatura" className="mx-auto max-w-6xl px-5 py-24">
      <SectionEyebrow>Por que assinar</SectionEyebrow>
      <SectionTitle>Um clube feito para quem ama jantar fora.</SectionTitle>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {items.map(({ icon: Icon, t, d }) => (
          <div key={t} className="flex gap-5 rounded-3xl border border-border bg-card p-6 shadow-card">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-gold text-gold-foreground">
              <Icon className="h-5 w-5" strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="font-display text-lg text-foreground">{t}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── App preview ─────────────────────────────────────────────────────── */

function AppPreview() {
  const screens = [
    { img: '/images/rest-1.jpg', label: 'Home' },
    { img: '/images/rest-3.jpg', label: 'Restaurante' },
    { img: '/images/rest-5.jpg', label: 'Benefício' },
    { img: '/images/rest-6.jpg', label: 'Perfil' },
  ]

  return (
    <section className="relative overflow-hidden bg-surface py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-12 md:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionEyebrow>No seu bolso</SectionEyebrow>
            <SectionTitle>O clube inteiro cabe em um aplicativo.</SectionTitle>
            <p className="mt-4 max-w-md text-muted-foreground">
              Acompanhe seu passaporte, descubra novas mesas e ative seus benefícios em segundos.
              Tudo com a elegância que a noite merece.
            </p>
            <ul className="mt-8 space-y-3 text-sm">
              {[
                'Passaporte digital com selos de visitas',
                'Curadoria semanal de novidades',
                'Ativação do benefício em um toque',
                'Histórico de economia em tempo real',
              ].map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-gold text-gold-foreground">
                    <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                  </span>
                  <span className="text-foreground/85">{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {screens.map((s, i) => (
              <div
                key={s.label}
                className="overflow-hidden rounded-3xl border border-border bg-background shadow-card transition-transform hover:-translate-y-1"
                style={{ transform: i % 2 ? 'translateY(24px)' : undefined }}
              >
                <div className="aspect-[3/4] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.img} alt={s.label} loading="lazy" className="h-full w-full object-cover" />
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <span className="font-display text-sm">{s.label}</span>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">App</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Testimonials ────────────────────────────────────────────────────── */

function Testimonials() {
  const t = [
    {
      name: 'Marina Castro',
      role: 'Sócia desde 2025',
      quote: 'Já paguei a assinatura inteira em três jantares. E descobri o melhor risoto da cidade no caminho.',
    },
    {
      name: 'Eduardo Mendes',
      role: 'Sócio fundador',
      quote: 'Sai do clichê de cupom. Parece um concierge — só me mostra lugares onde realmente vale ir.',
    },
    {
      name: 'Lívia Prado',
      role: 'Sócia desde 2026',
      quote: 'Virou minha desculpa favorita pra marcar jantar. Toda semana um lugar novo, sempre com benefício.',
    },
  ]
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <SectionEyebrow>Depoimentos</SectionEyebrow>
      <SectionTitle>O que nossos sócios contam.</SectionTitle>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {t.map((it) => (
          <figure
            key={it.name}
            className="flex flex-col justify-between rounded-3xl border border-border bg-card p-7 shadow-card"
          >
            <div className="flex gap-0.5 text-gold">
              {Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
            </div>
            <blockquote className="mt-5 font-display text-lg leading-relaxed text-foreground">
              &ldquo;{it.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-passport text-primary-foreground">
                <span className="font-display text-sm">{it.name[0]}</span>
              </span>
              <div>
                <p className="text-sm font-medium text-foreground">{it.name}</p>
                <p className="text-xs text-muted-foreground">{it.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

/* ─── FAQ ─────────────────────────────────────────────────────────────── */

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)
  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      className="block w-full px-6 py-5 text-left transition-colors hover:bg-surface/60"
    >
      <div className="flex items-start justify-between gap-4">
        <span className="font-display text-base text-foreground md:text-lg">{q}</span>
        <span className={`mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-border text-gold transition-transform ${open ? 'rotate-45' : ''}`}>
          <span className="text-sm leading-none">+</span>
        </span>
      </div>
      <div className={`grid overflow-hidden transition-[grid-template-rows] duration-300 ${open ? 'mt-3 grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
        <p className="overflow-hidden text-sm leading-relaxed text-muted-foreground">{a}</p>
      </div>
    </button>
  )
}

function Faq() {
  const items = [
    { q: 'Como o Mesa em Dobro funciona?', a: 'Você assina o clube uma vez por ano e ganha acesso ao benefício compre 1, ganhe 1 em todos os restaurantes parceiros. Tudo é ativado pelo aplicativo na hora do pedido.' },
    { q: 'Posso usar quantas vezes?', a: 'Sim. Cada restaurante parceiro pode ser visitado conforme as regras do benefício — muitos permitem uso recorrente durante todo o ano.' },
    { q: 'Quanto custa a assinatura?', a: 'O plano é anual e se paga sozinho em poucas saídas. Os valores e formas de pagamento ficam visíveis no momento da contratação dentro do aplicativo.' },
    { q: 'Como valido o benefício no restaurante?', a: 'Basta abrir o restaurante no app, tocar em "Usar benefício" e mostrar a confirmação ao atendente. Sem código, sem voucher impresso.' },
    { q: 'Existe fidelidade?', a: 'Não. Você assina por um período e usa à vontade. Sem multa, sem renovação automática surpresa.' },
    { q: 'Posso cancelar quando quiser?', a: 'Sim. O cancelamento é feito em poucos toques pelo próprio app, sem precisar falar com ninguém.' },
  ]

  return (
    <section id="faq" className="mx-auto max-w-3xl px-5 py-24">
      <SectionEyebrow>Dúvidas</SectionEyebrow>
      <SectionTitle>Tudo o que você precisa saber.</SectionTitle>

      <div className="mt-10 divide-y divide-border rounded-3xl border border-border bg-card shadow-card">
        {items.map((it, i) => <FaqItem key={i} q={it.q} a={it.a} />)}
      </div>
    </section>
  )
}

/* ─── Final CTA ───────────────────────────────────────────────────────── */

function FinalCta() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-24">
      <div className="relative overflow-hidden rounded-[40px] bg-gradient-passport p-10 text-primary-foreground shadow-hero md:p-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-gold opacity-25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-gradient-gold opacity-15 blur-3xl" />

        <div className="relative max-w-2xl">
          <span className="text-[11px] uppercase tracking-[0.25em] text-white/60">Comece hoje</span>
          <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
            A próxima boa história da sua noite começa em uma mesa.
          </h2>
          <p className="mt-4 text-white/75">
            Junte-se ao clube e descubra a cidade prato a prato — com o segundo sempre por nossa conta.
          </p>
          <div className="mt-8">
            <InterestForm dark />
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─── Footer ──────────────────────────────────────────────────────────── */

function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-passport text-primary-foreground">
              <span className="font-display text-sm">M</span>
            </span>
            <span className="font-display text-lg">Mesa em Dobro</span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            O clube gastronômico de descoberta que transforma cada saída em uma economia — e cada noite em uma história.
          </p>
        </div>

        <div>
          <p className="font-display text-sm text-foreground">Clube</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href="#como-funciona" className="hover:text-foreground">Como funciona</a></li>
            <li><a href="#restaurantes" className="hover:text-foreground">Restaurantes</a></li>
            <li><a href="#faq" className="hover:text-foreground">Dúvidas</a></li>
            <li><a href="#" className="hover:text-foreground">Entrar no app</a></li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm text-foreground">Contato</p>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <a href="mailto:ola@mesaemdobro.com" className="flex items-center gap-2 hover:text-foreground">
                <Mail className="h-3.5 w-3.5" /> ola@mesaemdobro.com
              </a>
            </li>
            <li>
              <a href="https://instagram.com" className="flex items-center gap-2 hover:text-foreground">
                <InstagramIcon className="h-3.5 w-3.5" /> @mesaemdobro
              </a>
            </li>
            <li><a href="#" className="hover:text-foreground">Central de ajuda</a></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-5 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Mesa em Dobro. Todos os direitos reservados.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-foreground">Termos</a>
            <a href="#" className="hover:text-foreground">Privacidade</a>
            <a href="#" className="hover:text-foreground">Suporte</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ─── Interest Form ───────────────────────────────────────────────────── */

/*
 * CONFIGURAÇÃO DO GOOGLE FORMS
 * ─────────────────────────────────────────────────────────────────────────
 * 1. Crie um Google Form com os campos: Nome, E-mail, Cidade
 * 2. Abra o formulário e copie o link de resposta:
 *    Formulário → … → Incorporar → copie a action URL da tag <form>
 *    (formato: https://docs.google.com/forms/d/e/FORM_ID/formResponse)
 * 3. Para cada campo, inspecione o HTML do formulário e copie o name
 *    de cada input (formato: entry.XXXXXXXXX)
 * 4. Substitua as constantes abaixo:
 */
const GOOGLE_FORM_ACTION = 'https://docs.google.com/forms/d/e/1FAIpQLSdyT2aOZSK8ZHKBpHXmo2glOTNINZtOfP0k2YqdOvIN0WP-Xw/formResponse'
const FIELD_NOME   = 'entry.582168715'
const FIELD_EMAIL  = 'entry.197014360'
const FIELD_CIDADE = 'entry.1424478973'

function InterestForm({ dark = false }: { dark?: boolean }) {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    // Submete para o Google Forms via iframe oculto (evita redirect)
    const form = e.currentTarget
    const iframe = document.getElementById('gform-iframe') as HTMLIFrameElement | null
    if (iframe) {
      form.target = 'gform-iframe'
      form.submit()
    }
    // Aguarda brevemente e exibe confirmação (Google Forms não retorna JSON)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 800)
  }

  const label   = dark ? 'text-white/70' : 'text-muted-foreground'
  const input   = dark
    ? 'bg-white/10 border-white/20 text-white placeholder:text-white/30 focus:border-white/50'
    : 'bg-card border-border text-foreground placeholder:text-muted-foreground focus:border-primary/40'
  const btn     = dark
    ? 'bg-gold text-gold-foreground hover:opacity-90'
    : 'bg-primary text-primary-foreground hover:opacity-90'

  if (submitted) {
    return (
      <div className={`rounded-2xl border px-6 py-5 ${dark ? 'border-white/15 bg-white/10' : 'border-border bg-card shadow-card'}`}>
        <div className="flex items-center gap-3">
          <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${dark ? 'bg-gold text-gold-foreground' : 'bg-gradient-gold text-gold-foreground'}`}>
            <Check className="h-4 w-4" strokeWidth={2.5} />
          </span>
          <div>
            <p className={`font-display text-base ${dark ? 'text-white' : 'text-foreground'}`}>
              Recebemos seu interesse!
            </p>
            <p className={`mt-0.5 text-sm ${dark ? 'text-white/60' : 'text-muted-foreground'}`}>
              Você será o primeiro a saber quando o Mesa em Dobro chegar na sua cidade.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
      {/* iframe oculto que captura a resposta do Google Forms */}
      <iframe id="gform-iframe" name="gform-iframe" className="hidden" aria-hidden="true" />

      <form
        action={GOOGLE_FORM_ACTION}
        method="POST"
        onSubmit={handleSubmit}
        className="flex flex-col gap-3"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label className={`text-[11px] uppercase tracking-[0.15em] ${label}`}>Nome</label>
            <input
              type="text"
              name={FIELD_NOME}
              required
              placeholder="Seu nome"
              className={`rounded-xl border px-4 py-2.5 text-sm outline-none transition-colors ${input}`}
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className={`text-[11px] uppercase tracking-[0.15em] ${label}`}>Cidade</label>
            <input
              type="text"
              name={FIELD_CIDADE}
              required
              placeholder="Sua cidade"
              className={`rounded-xl border px-4 py-2.5 text-sm outline-none transition-colors ${input}`}
            />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <label className={`text-[11px] uppercase tracking-[0.15em] ${label}`}>E-mail</label>
          <input
            type="email"
            name={FIELD_EMAIL}
            required
            placeholder="seu@email.com"
            className={`rounded-xl border px-4 py-2.5 text-sm outline-none transition-colors ${input}`}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className={`mt-1 inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-medium transition-opacity disabled:opacity-60 ${btn}`}
        >
          {loading ? (
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
          ) : (
            <>
              <Sparkles className="h-3.5 w-3.5" />
              Quero o app na minha cidade
            </>
          )}
        </button>

        <p className={`text-[11px] ${dark ? 'text-white/40' : 'text-muted-foreground'}`}>
          Sem spam. Você será avisado apenas quando lançarmos na sua cidade.
        </p>
      </form>
    </>
  )
}

/* ─── helpers ─────────────────────────────────────────────────────────── */

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return <span className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground">{children}</span>
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-3 max-w-3xl font-display text-3xl leading-tight tracking-tight text-foreground md:text-5xl">{children}</h2>
}
