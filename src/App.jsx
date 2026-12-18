import content from './content.js'
import Waitlist from './components/Waitlist.jsx'
import './App.css'

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading is-centered">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  )
}

function App() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#top" aria-label={content.brand.name}>
            <span className="brand-mark" aria-hidden="true">
              <span />
            </span>
            <span>{content.brand.name}</span>
          </a>
          <nav className="main-nav" aria-label={content.navigationLabel}>
            {content.navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-inner page-width">
            <div className="hero-copy">
              <p className="eyebrow">{content.hero.eyebrow}</p>
              <h1 id="hero-title">{content.hero.title}</h1>
              <p className="hero-description">{content.hero.description}</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#waitlist">
                  {content.hero.primaryAction}
                  <span aria-hidden="true">↗</span>
                </a>
                <a className="button button-quiet" href="#preview">
                  {content.hero.secondaryAction}
                </a>
              </div>
              <div className="data-note">
                <span className="data-note-icon" aria-hidden="true">✦</span>
                <span>{content.brand.tagline}</span>
              </div>
            </div>

            <article className="forecast-card" aria-label={content.hero.forecastLabel}>
              <div className="forecast-topline">
                <span>{content.hero.forecastLabel}</span>
                <span className="live-dot" aria-hidden="true" />
              </div>
              <div className="weather-scene" aria-hidden="true">
                <span className="sun-shape" />
                <span className="cloud-shape cloud-back" />
                <span className="cloud-shape cloud-front" />
              </div>
              <div className="forecast-main">
                <div>
                  <p className="forecast-word">{content.hero.forecast}</p>
                  <p className="forecast-caption">{content.hero.forecastDescription}</p>
                </div>
                <div className="tomorrow-pill">
                  <span>{content.hero.tomorrowLabel}</span>
                  <strong>{content.hero.tomorrow}</strong>
                </div>
              </div>
              <div className="condition-list">
                {content.hero.conditions.map((condition) => (
                  <div className="condition-row" key={condition.label}>
                    <span className="condition-icon" aria-hidden="true">
                      {condition.icon}
                    </span>
                    <span>{condition.label}</span>
                    <strong>{condition.value}</strong>
                  </div>
                ))}
              </div>
              <span className="card-sparkle sparkle-one" aria-hidden="true">✦</span>
              <span className="card-sparkle sparkle-two" aria-hidden="true">✧</span>
            </article>
            <span className="hero-orbit orbit-one" aria-hidden="true" />
            <span className="hero-orbit orbit-two" aria-hidden="true" />
          </div>
        </section>

        <section className="content-section concern-section" id={content.concern.id}>
          <div className="page-width">
            <SectionHeading
              eyebrow={content.concern.eyebrow}
              title={content.concern.title}
              description={content.concern.description}
            />
            <div className="card-grid">
              {content.concern.cards.map((card, index) => (
                <article className="info-card concern-card" key={card.title}>
                  <span className={`card-icon card-icon-${index + 1}`} aria-hidden="true">
                    {card.icon}
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="card-bottom-mark" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section solution-section" id={content.solution.id}>
          <div className="page-width">
            <SectionHeading
              eyebrow={content.solution.eyebrow}
              title={content.solution.title}
              description={content.solution.description}
            />
            <div className="card-grid">
              {content.solution.cards.map((card, index) => (
                <article className="info-card solution-card" key={card.title}>
                  <span className="solution-number">0{index + 1}</span>
                  <span className="card-icon" aria-hidden="true">{card.icon}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="card-arrow" aria-hidden="true">↗</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section faq-section" id={content.faq.id}>
          <div className="page-width">
            <SectionHeading
              eyebrow={content.faq.eyebrow}
              title={content.faq.title}
              description=""
            />
            <div className="faq-list">
              {content.faq.items.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section preview-section" id={content.preview.id}>
          <div className="page-width">
            <SectionHeading
              eyebrow={content.preview.eyebrow}
              title={content.preview.title}
              description={content.preview.description}
            />
            <div className="preview-showcase">
              <article className="preview-panel preview-today">
                <div className="preview-panel-heading">
                  <span className="preview-label">{content.preview.sampleLabel}</span>
                  <span className="preview-menu" aria-hidden="true">•••</span>
                </div>
                <div className="preview-weather-art" aria-hidden="true">
                  <span className="preview-sun" />
                  <span className="preview-cloud" />
                </div>
                <p className="preview-status">{content.preview.todayForecast}</p>
                <h3>{content.preview.todayTitle}</h3>
                <p className="preview-summary">{content.preview.todaySummary}</p>
                <div className="preview-progress" aria-hidden="true">
                  <span />
                </div>
                <p className="preview-subtitle">{content.preview.todayDescription}</p>
              </article>
              <article className="preview-panel preview-tomorrow">
                <div className="preview-panel-heading">
                  <span className="preview-label">{content.preview.sampleLabel}</span>
                  <span className="preview-star" aria-hidden="true">✦</span>
                </div>
                <div className="tomorrow-art" aria-hidden="true">
                  <span className="tomorrow-moon" />
                  <span className="tomorrow-cloud" />
                  <span className="tiny-star star-a" />
                  <span className="tiny-star star-b" />
                  <span className="tiny-star star-c" />
                </div>
                <p className="preview-status">{content.preview.tomorrowForecast}</p>
                <h3>{content.preview.tomorrowTitle}</h3>
                <p className="preview-summary">{content.preview.tomorrowSummary}</p>
                <div className="tomorrow-bars" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                  <span />
                </div>
                <p className="preview-subtitle">{content.preview.tomorrowDescription}</p>
              </article>
            </div>
            <p className="preview-disclaimer">
              <span aria-hidden="true">ⓘ</span>
              {content.preview.disclaimer}
            </p>
          </div>
        </section>

        <Waitlist />
      </main>

      <footer className="site-footer">
        <div className="footer-inner page-width">
          <a className="brand footer-brand" href="#top">
            <span className="brand-mark" aria-hidden="true"><span /></span>
            <span>{content.footer.copyright}</span>
          </a>
          <p>{content.footer.closing}</p>
        </div>
      </footer>
    </>
  )
}

export default App
