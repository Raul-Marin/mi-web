import { ArrowRight, ArrowUpRight } from '@phosphor-icons/react'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=2400&q=80'

function App() {
  return (
    <div className="grain min-h-[100dvh]">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-5 md:px-10">
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-white md:text-xl"
          >
            Kairo
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium text-white/85 md:flex">
            <a href="#metodo" className="transition-colors hover:text-white">
              Método
            </a>
            <a href="#espacios" className="transition-colors hover:text-white">
              Espacios
            </a>
            <a
              href="#empezar"
              className="rounded-full border border-white/30 px-4 py-2 transition-colors hover:border-white hover:bg-white/10"
            >
              Empezar
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative isolate min-h-[100dvh] overflow-hidden text-white">
          <img
            src={HERO_IMAGE}
            alt="Interior luminoso con mesas de trabajo y luz natural"
            className="hero-media absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(115deg, rgba(20,32,28,0.82) 0%, rgba(20,32,28,0.55) 48%, rgba(20,32,28,0.28) 100%)',
            }}
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              background:
                'radial-gradient(ellipse 70% 55% at 20% 80%, rgba(31,107,74,0.45), transparent 70%)',
            }}
          />

          <div className="relative z-10 mx-auto flex min-h-[100dvh] max-w-[1400px] flex-col justify-end px-6 pb-16 pt-28 md:px-10 md:pb-20">
            <p className="animate-rise font-display text-5xl font-bold tracking-tighter text-white sm:text-6xl md:text-8xl lg:text-9xl">
              Kairo
            </p>
            <h1 className="animate-rise-delay-1 mt-6 max-w-2xl font-display text-3xl font-medium tracking-tight text-white/95 sm:text-4xl md:text-5xl">
              Espacios de trabajo que respiran claridad.
            </h1>
            <p className="animate-rise-delay-2 mt-5 max-w-md text-base leading-relaxed text-white/75 md:text-lg">
              Diseñamos ritmos, luz y silencio para equipos que quieren
              concentrarse sin ruido visual.
            </p>
            <div className="animate-rise-delay-3 mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#empezar"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-transform duration-200 hover:bg-accent-hover active:scale-[0.98]"
              >
                Reservar visita
                <ArrowRight size={18} weight="bold" />
              </a>
              <a
                href="#metodo"
                className="inline-flex items-center gap-2 text-sm font-medium text-white/85 transition-colors hover:text-white"
              >
                Ver el método
                <ArrowUpRight size={16} weight="bold" />
              </a>
            </div>
          </div>
        </section>

        <section id="metodo" className="bg-paper px-6 py-24 md:px-10 md:py-32">
          <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-[1fr_1.2fr] md:gap-20">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">
                Método
              </p>
              <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
                Menos interfaz.
                <br />
                Más presencia.
              </h2>
              <div className="pulse-line mt-8 h-px w-40 bg-accent" />
            </div>
            <div className="space-y-8 text-lg leading-relaxed text-ink-soft">
              <p>
                Kairo combina arquitectura ligera, materiales táctiles y una
                capa digital mínima. Nada de dashboards saturados: solo el
                flujo que necesitas para empezar el día.
              </p>
              <p>
                Cada estudio se calibra con luz natural, acústica controlada y
                zonas de foco que puedes reservar en segundos.
              </p>
            </div>
          </div>
        </section>

        <section id="espacios" className="border-t border-fog bg-mist px-6 py-24 md:px-10 md:py-32">
          <div className="mx-auto max-w-[1400px]">
            <h2 className="max-w-xl font-display text-4xl font-semibold tracking-tight text-ink md:text-5xl">
              Tres ritmos. Un mismo silencio.
            </h2>
            <ul className="mt-16 grid gap-0 border-t border-ink/15 md:grid-cols-3">
              {[
                {
                  name: 'Foco',
                  copy: 'Cabinas individuales con luz cálida y cero notificaciones visuales.',
                },
                {
                  name: 'Atelier',
                  copy: 'Mesas compartidas para sprints cortos, con pizarras y cableado limpio.',
                },
                {
                  name: 'Ágora',
                  copy: 'Sala abierta para presentaciones, con acústica pensada para hablar bajo.',
                },
              ].map((item) => (
                <li
                  key={item.name}
                  className="border-b border-ink/15 py-10 md:border-b-0 md:border-r md:px-8 md:py-12 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
                >
                  <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                    {item.name}
                  </h3>
                  <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-soft">
                    {item.copy}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="empezar"
          className="relative overflow-hidden bg-ink px-6 py-24 text-mist md:px-10 md:py-32"
        >
          <div
            className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full opacity-30"
            style={{
              background:
                'radial-gradient(circle, rgba(31,107,74,0.7), transparent 68%)',
            }}
          />
          <div className="relative mx-auto flex max-w-[1400px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <h2 className="font-display text-4xl font-semibold tracking-tight md:text-6xl">
                Empieza tu semana en Kairo.
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-mist/70">
                Cuéntanos tu equipo y te proponemos un estudio en 48 horas.
              </p>
            </div>
            <a
              href="mailto:hola@kairo.studio"
              className="inline-flex items-center gap-2 self-start rounded-full bg-mist px-6 py-3 text-sm font-semibold text-ink transition-transform duration-200 hover:bg-white active:scale-[0.98]"
            >
              hola@kairo.studio
              <ArrowRight size={18} weight="bold" />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/10 bg-paper px-6 py-8 md:px-10">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 text-sm text-ink-soft md:flex-row md:items-center md:justify-between">
          <span className="font-display font-semibold text-ink">Kairo</span>
          <span>© {new Date().getFullYear()} Kairo Studio</span>
        </div>
      </footer>
    </div>
  )
}

export default App
