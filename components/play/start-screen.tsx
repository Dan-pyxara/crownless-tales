import { BrandMark } from '@/components/shared/brand-mark'
import { Surface } from '@/components/shared/surface'
import type { Game, Season } from '@/types/game'
import { ArrowRight, BookOpen, RotateCcw } from 'lucide-react'
import Link from 'next/link'

export function StartScreen({ game, season }: { game: Game; season: Season }) {
  return (
    <main className="min-h-[calc(100vh-4rem)] bg-[url('/images/landing-hero.png')] bg-cover bg-center">
      <div className="min-h-[calc(100vh-4rem)] bg-background/70 px-4 py-10 backdrop-blur-[1px]">
        <section className="mx-auto flex min-h-[calc(100vh-9rem)] max-w-6xl flex-col justify-center gap-8">
          <BrandMark size="lg" subtitle="Season I" />
          <div className="max-w-3xl">
            <h1 className="text-shadow-gold font-serif text-5xl font-semibold md:text-7xl">
              {game.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              {game.tagline}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground" href="/play/path">
              Start Season I <ArrowRight className="size-4" />
            </Link>
            <Link className="inline-flex items-center gap-2 rounded-md border border-border bg-card/80 px-4 py-2 text-sm font-semibold text-foreground" href="/play/season/blackfen">
              Continue <RotateCcw className="size-4" />
            </Link>
            <Link className="inline-flex items-center gap-2 rounded-md border border-border bg-card/80 px-4 py-2 text-sm font-semibold text-foreground" href="/play/chronicle">
              Chronicle <BookOpen className="size-4" />
            </Link>
          </div>
          <Surface className="max-w-xl p-5">
            <p className="text-xs uppercase tracking-[0.22em] text-primary">Preview</p>
            <h2 className="mt-2 font-serif text-2xl font-semibold">{season.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{season.subtitle}</p>
            <p className="mt-4 text-sm text-foreground">{season.politicalQuestion}</p>
          </Surface>
          <div className="grid max-w-3xl gap-3 text-sm text-muted-foreground sm:grid-cols-3">
            <span className="rounded-md border border-border/60 bg-background/70 px-3 py-2">Deterministic decisions</span>
            <span className="rounded-md border border-border/60 bg-background/70 px-3 py-2">Political consequences</span>
            <span className="rounded-md border border-border/60 bg-background/70 px-3 py-2">No dice, no perfect choices</span>
          </div>
        </section>
      </div>
    </main>
  )
}
