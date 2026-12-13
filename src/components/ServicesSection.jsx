import {
  cooperationSteps,
  maintenancePlan,
  pricingPlans,
  servicesFaq,
  servicesHero,
} from '../data/services-plans.js'

function Icon({ name, size = 15 }) {
  const paths = {
    arrow: (
      <>
        <path d="M5 19 19 5" />
        <path d="M8 5h11v11" />
      </>
    ),
    arrowRight: (
      <>
        <path d="M4 12h15" />
        <path d="m13 5 7 7-7 7" />
      </>
    ),
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

function PricingCard({ plan, onInquire }) {
  return (
    <article
      className={plan.featured ? 'pricing-card pricing-card-featured' : 'pricing-card'}
      id={`plan-${plan.id}`}
    >
      {plan.badge && <span className="pricing-badge">{plan.badge}</span>}
      <span className="eyebrow">
        {plan.index} / {plan.nameEn.toUpperCase()}
      </span>
      <h3 className="pricing-name">{plan.name}</h3>
      <p className="pricing-price">
        {plan.price}
        <span className="pricing-price-note">{servicesHero.priceNote}</span>
      </p>
      <p className="pricing-audience">{plan.audience}</p>
      <ul className="pricing-features">
        {plan.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      <p className="pricing-delivery">
        <strong>交付</strong> {plan.delivery}
      </p>
      <PackageExample plan={plan} />
      <div className="pricing-actions">
        <button type="button" className="button button-dark" onClick={() => onInquire(plan.id)}>
          {plan.cta}
          <Icon name="arrowRight" size={16} />
        </button>
      </div>
    </article>
  )
}

function PackageExample({ plan }) {
  if (plan.examples?.length) {
    return (
      <p className="pricing-example">
        <strong>範例</strong>{' '}
        {plan.examples.map((ex, i) => (
          <span key={ex.href}>
            {i > 0 && '、'}
            <a href={ex.href} target="_blank" rel="noreferrer">
              {ex.label}
            </a>
          </span>
        ))}
      </p>
    )
  }
  if (plan.example) {
    return (
      <p className="pricing-example">
        <strong>範例</strong>{' '}
        <a href={plan.example.href} target="_blank" rel="noreferrer">
          {plan.example.label}
        </a>
      </p>
    )
  }
  return null
}

export default function ServicesSection({ onInquire }) {
  return (
    <section className="services-section section-shell" id="services">
      <div className="section-heading">
        <div>
          <span className="eyebrow">04 / SERVICES & PRICING</span>
          <h2>
            一站式獨立
            <br />
            <em>官網建置</em>
          </h2>
        </div>
        <p>{servicesHero.subtitle}</p>
      </div>

      <div className="services-intro">
        <p className="services-intro-title">{servicesHero.title}</p>
        <div className="services-intro-actions">
          <a className="button button-dark" href="#plans">
            查看方案
            <Icon name="arrowRight" size={16} />
          </a>
          <a className="text-link" href="#contact">
            免費評估需求
            <Icon name="arrow" size={14} />
          </a>
        </div>
      </div>

      <div className="pricing-grid" id="plans">
        {pricingPlans.map((plan) => (
          <PricingCard key={plan.id} plan={plan} onInquire={onInquire} />
        ))}
      </div>

      <article className="maintenance-card">
        <div>
          <span className="eyebrow">MAINTENANCE</span>
          <h3 className="pricing-name">{maintenancePlan.title}</h3>
          <p className="pricing-price maintenance-price">{maintenancePlan.price}</p>
          <ul className="pricing-features">
            {maintenancePlan.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="pricing-addons">
            <strong>常見加購</strong> {maintenancePlan.addons.join('、')}
          </p>
        </div>
        <button type="button" className="button button-dark" onClick={() => onInquire(maintenancePlan.planId)}>
          {maintenancePlan.cta}
          <Icon name="arrowRight" size={16} />
        </button>
      </article>

      <div className="services-process">
        <span className="eyebrow">PROCESS / 合作四步驟</span>
        <ol className="coop-steps">
          {cooperationSteps.map((s) => (
            <li key={s.n}>
              <span className="lab-number">{s.n}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="services-faq">
        <span className="eyebrow">FAQ</span>
        <dl className="faq-list">
          {servicesFaq.map((item) => (
            <div key={item.q}>
              <dt>{item.q}</dt>
              <dd>{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}