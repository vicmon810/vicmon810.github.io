import { useTranslation } from 'react-i18next'
import { MatrixBackground } from './components/ParticleBackground'
import { projects } from './data/projects'
import { useTheme } from './hooks/useTheme'
//import { LanguageIcon, MoonIcon, SunIcon } from './components/icons/ThemeIcons'
import { CursorParticles } from './components/CursorParticles'


function App() {
  const { t, i18n } = useTranslation()
  const {  resolvedTheme, cycleThemeMode } = useTheme()

  const toggleLanguage = async () => {
    const nextLanguage = i18n.language.startsWith('zh') ? 'en' : 'zh'
    await i18n.changeLanguage(nextLanguage)
  }

  const themeLabel = resolvedTheme === 'dark'? 'Light' : 'Dark'

  const focusItems = [
    {
      key: 'data',
      title: t('focus.data.title'),
      body: t('focus.data.body'),
    },
    {
      key: 'automation',
      title: t('focus.automation.title'),
      body: t('focus.automation.body'),
    },
    {
      key: 'ai',
      title: t('focus.ai.title'),
      body: t('focus.ai.body'),
    },
  ]

  return (
    <main className="min-h-screen text-slate-900 dark:text-slate-100">
      <MatrixBackground />
       <CursorParticles />
        <nav className="fixed right-4 top-4 z-50 flex items-center justify-end md:right-6 md:top-6">
          
          <div className="flex items-center gap-3">
            <button
              
              type="button"
              onClick={cycleThemeMode}
              aria-label="Toggle theme"
              title={themeLabel}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white/70 text-slate-700 shadow-sm backdrop-blur transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
            
              >
               <img src='/dark.svg'
              alt='/light.svg'
              className='h-5 w-5 dark:invert'
              />
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              aria-label="Toggle language"
              title={t('nav.language')}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white/70 text-slate-700 shadow-sm backdrop-blur transition hover:border-sky-500 hover:text-sky-600 dark:border-slate-700 dark:bg-slate-950/70 dark:text-slate-200 dark:hover:border-sky-400 dark:hover:text-sky-300"
              >
              <img src={resolvedTheme === 'dark'? '/language_dark.svg': '/language_light.svg'}
              alt=''
              className='h-5 w-5 dark:invert'
              />
            </button>
          </div>
        </nav>
      <div className="mx-auto w-[min(1040px,calc(100%-32px))] py-10 md:py-20">
     

        <section className="mb-24">
          <p className="welcome-item welcome-delay-4 mb-4 text-sm uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
            {t('hero.location')}
          </p>

          <h1 className="welcome-item welcome-delay-1 text-6xl font-bold tracking-tight text-slate-950 dark:text-white md:text-8xl">
            {t('hero.name')}
          </h1>

          <p className=" welcome-item welcome-delay-2 mt-8 max-w-3xl text-3xl font-semibold leading-tight text-slate-950 dark:text-slate-100 md:text-5xl">
            {t('hero.title')}
          </p>

          <p className="welcome-item welcome-delay-3 mt-6 max-w-2xl text-lg leading-8 text-slate-700 dark:text-slate-300">
            {t('hero.intro')}
          </p>

          <div className="welcome-item welcome-delay-5 mt-8 flex flex-wrap gap-4">
            <a
              className="rounded-full bg-sky-500 px-5 py-3 font-semibold text-white hover:bg-sky-600 dark:bg-sky-400 dark:text-slate-950 dark:hover:bg-sky-300"
              href="/kris_mao.pdf"
              target="_blank"
              rel="noreferrer"
            >
              {t('hero.cv')}
            </a>

            <a
              className="rounded-full border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-600 dark:border-slate-600 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
              href="https://github.com/vicmon810"
              target="_blank"
              rel="noreferrer"
            >
              {t('hero.github')}
            </a>

            <a
              className="rounded-full border border-slate-300 px-5 py-3 font-semibold text-slate-800 hover:border-sky-500 hover:text-sky-600 dark:border-slate-600 dark:text-slate-100 dark:hover:border-sky-400 dark:hover:text-sky-300"
              href="mailto:m384572038@gmail.com"
            >
              {t('hero.email')}
            </a>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="mb-6 text-3xl font-bold text-slate-950 dark:text-white">
            {t('sections.projects')}
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="rounded-2xl border border-slate-200 bg-white/75 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70"
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
                    {project.title}
                  </h3>

                  <span className="rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300">
                    {project.status}
                  </span>
                </div>

                <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex gap-4 text-sm font-semibold text-sky-600 dark:text-sky-400">
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer">
                      Live site
                    </a>
                  )}
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer">
                      GitHub
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="mb-20 rounded-2xl border border-slate-200 bg-white/75 p-6 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-3xl font-bold text-slate-950 dark:text-white">
            {t('sections.about')}
          </h2>

          <div className="mt-5 max-w-3xl space-y-4 text-slate-700 dark:text-slate-300">
            <p>{t('about.p1')}</p>
            <p>{t('about.p2')}</p>
            <p>{t('about.p3')}</p>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="mb-6 text-3xl font-bold text-slate-950 dark:text-white">
            {t('sections.focus')}
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            {focusItems.map((item) => (
              <div key={item.key} className="border-l-2 border-sky-500 pl-5 dark:border-sky-400">
                <h3 className="text-xl font-semibold text-slate-950 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-slate-700 dark:text-slate-300">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="mb-4 text-3xl font-bold text-slate-950 dark:text-white">
            {t('sections.writing')}
          </h2>
          <p className="text-slate-700 dark:text-slate-300">
            {t('writing.body')}
          </p>
        </section>

        <footer className="border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-500">
          {t('footer.built')}
        </footer>
      </div>
    </main>
  )
}

export default App