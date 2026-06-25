import { useTranslation } from 'react-i18next'

function App() {
  const { t, i18n } = useTranslation()
  const isRtl = i18n.language === 'fa'

  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 py-16">
      <p className="mb-4 text-sm tracking-wide text-karen-accent uppercase">
        {t('meta.setupComplete')}
      </p>
      <h1
        className={`max-w-3xl text-center text-3xl font-bold sm:text-5xl ${
          isRtl ? 'leading-relaxed' : 'leading-tight'
        }`}
      >
        {t('hero.title')}
      </h1>
      <p
        className={`mt-6 max-w-2xl text-center text-base text-white/70 sm:text-lg ${
          isRtl ? 'leading-8' : 'leading-relaxed'
        }`}
      >
        {t('hero.subtitle')}
      </p>

      {/* RTL smoke-test: logical margin flips with dir */}
      <div className="mt-12 flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-white/60">
        <span
          className="size-2 rounded-full bg-karen-accent"
          aria-hidden="true"
        />
        <span>
          {isRtl ? 'زبان پیش‌فرض: فارسی (RTL)' : 'Default: Persian (RTL)'}
        </span>
      </div>
    </main>
  )
}

export default App
