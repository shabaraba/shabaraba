import { Arrow } from './Arrow';
import { contactEmail, contactFormUrl, mainAction, plugins, products } from './content';

const accounts = [
  { name: 'GitHub', url: 'https://github.com/shabaraba' },
  { name: 'X', url: 'https://twitter.com/shaba_dev' },
  { name: 'Qiita', url: 'https://qiita.com/shabaraba' },
];

function Column({ title, links }: { title: string; links: { name: string; url: string }[] }) {
  return (
    <div className="span-2 footer__col">
      <h3>{title}</h3>
      <ul>
        {links.map((link) => (
          <li key={link.url}><a href={link.url}>{link.name}</a></li>
        ))}
      </ul>
    </div>
  );
}

export function Closing() {
  return (
    <footer className="footer closing footer--statement" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--type">
          <div className="section-head">
            <h2 id="close-h"><span className="phrase">開発のご相談を</span><span className="phrase">受け付けています</span></h2>
            <p>
              お問い合わせフォームか、<a className="link" href={`mailto:${contactEmail}`}>{contactEmail}</a> へご連絡ください。
            </p>
          </div>
          <a className="btn btn--primary btn--xl btn--wide" href={contactFormUrl}>{mainAction}<Arrow /></a>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <a className="nav__logo" href="#top">ShabaDev</a>
              <p className="footer__lede">アプリと開発ツールを作る個人事業です。代表：しゃば</p>
            </div>
            <Column title="製品" links={products.map(({ name, url }) => ({ name, url }))} />
            <Column title="プラグイン" links={plugins.map(({ name, url }) => ({ name, url }))} />
            <Column title="読みもの" links={[{ name: '代表の個人ブログ', url: '/blog' }]} />
            <Column title="アカウント" links={accounts} />
          </div>
          <div className="footer__legal">
            <span>
              &copy; 2026 ShabaDev &nbsp; <a href="/privacy">プライバシーポリシー</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
