import { Link, useParams } from 'react-router-dom'
import CarolPlaylist from '../components/CarolPlaylist'
import YouTubeEmbed from '../components/YouTubeEmbed'
import { traditions } from '../data/traditions'

/** Generic themed page following the plan's content structure. */
export default function TraditionPage() {
  const { slug } = useParams()
  const t = traditions.find((x) => x.slug === slug)

  if (!t) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <p>Page not found. <Link className="text-gold underline" to="/">Back to the village</Link></p>
      </div>
    )
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 pb-24">
      <h1 className="font-display text-4xl text-gold">{t.emoji} {t.title}</h1>
      <p className="mt-2 text-snow/70">{t.tagline}</p>

      <section className="mt-8"><p className="text-lg">{t.intro}</p></section>
      <section className="mt-8">
        <h2 className="font-display text-2xl text-gold">The Story Behind the Tradition</h2>
        {t.story.map((p) => (
          <p key={p} className="mt-3">{p}</p>
        ))}
      </section>
      {t.rhyme && (
        <section className="mt-8">
          <h2 className="font-display text-2xl text-gold">A Little Rhyme</h2>
          <blockquote className="mt-3 border-l-4 border-gold/50 pl-4 italic">
            {t.rhyme.map((line) => <p key={line}>{line}</p>)}
          </blockquote>
        </section>
      )}
      {t.sweets && (
        <section className="mt-8">
          <h2 className="font-display text-2xl text-gold">Christmas Sweets Across India</h2>
          <ul className="mt-3 grid gap-3 sm:grid-cols-2">
            {t.sweets.map((s) => (
              <li key={s.name} className="rounded-xl border border-gold/30 bg-white/5 p-4">
                <p className="text-sm text-snow/60">{s.region}</p>
                <p className="font-display text-lg text-gold">{s.name}</p>
                <p className="mt-1 text-sm">{s.note}</p>
              </li>
            ))}
          </ul>
        </section>
      )}
      {t.carols && (
        <section className="mt-8">
          <h2 className="font-display text-2xl text-gold">Carol Playlist</h2>
          <CarolPlaylist carols={t.carols} />
        </section>
      )}
      {t.recipe && (
        <section className="mt-8">
          <h2 className="font-display text-2xl text-gold">Easy Plum Cake Recipe</h2>
          <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
            <div><dt className="text-snow/60">Makes</dt><dd>{t.recipe.serves}</dd></div>
            <div><dt className="text-snow/60">Preparation</dt><dd>{t.recipe.prepTime}</dd></div>
            <div><dt className="text-snow/60">Baking time</dt><dd>{t.recipe.bakeTime}</dd></div>
            <div><dt className="text-snow/60">Oven temperature</dt><dd>{t.recipe.temperature}</dd></div>
          </dl>
          <h3 className="mt-5 font-display text-xl text-gold">Ingredients</h3>
          <ul className="mt-2 list-disc pl-6">
            {t.recipe.ingredients.map((i) => <li key={i}>{i}</li>)}
          </ul>
          <h3 className="mt-5 font-display text-xl text-gold">Method</h3>
          <ol className="mt-2 list-decimal space-y-2 pl-6">
            {t.recipe.steps.map((s) => <li key={s}>{s}</li>)}
          </ol>
          <h3 className="mt-5 font-display text-xl text-gold">Variations</h3>
          {t.recipe.variations.map((v) => (
            <p key={v.title} className="mt-2"><strong>{v.title}:</strong> {v.text}</p>
          ))}
          <h3 className="mt-5 font-display text-xl text-gold">Storage</h3>
          <p className="mt-2">{t.recipe.storage}</p>
        </section>
      )}
      <section className="mt-8">
        <h2 className="font-display text-2xl text-gold">What It Symbolizes</h2>
        <p className="mt-2">{t.symbolizes}</p>
      </section>
      <section className="mt-8">
        <h2 className="font-display text-2xl text-gold">Did You Know?</h2>
        <ul className="mt-2 list-disc pl-6">
          {t.didYouKnow.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </section>
      {!t.carols && (
        <section className="mt-8">
          <h2 className="mb-3 font-display text-2xl text-gold">Watch</h2>
          <YouTubeEmbed key={t.slug} videoId={t.videoId} title={t.title} vertical={t.videoVertical} />
        </section>
      )}
    </article>
  )
}
