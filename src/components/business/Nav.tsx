import { contactFormUrl, mainAction, products } from './content';

const sections = [
  { label: 'プラグイン', href: '#tools' },
  { label: 'ご相談', href: '#services' },
  { label: 'プロフィール', href: '#profile' },
  { label: 'ブログ', href: '/blog' },
];

export function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">本文へ移動</a>
        <a className="nav__logo" href="#top">ShabaDev</a>
        <nav className="nav__links" aria-label="メイン">
          <div className="nav__item">
            <a className="nav__link" href="#products">
              製品{' '}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                {products.map((product) => (
                  <a key={product.name} className="menu-card span-4" href={product.url}>
                    <div className="panel">
                      <img className="frame__img" src={product.image} alt="" loading="lazy" />
                    </div>
                    <span className="t-card">{product.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
          {sections.map((section) => (
            <div key={section.href} className="nav__item">
              <a className="nav__link" href={section.href}>{section.label}</a>
            </div>
          ))}
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href={contactFormUrl}>{mainAction}</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="メニュー">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
