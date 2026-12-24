import { plugins } from './content';

const backends = ['Claude', 'Codex', 'Copilot', 'Grok'];

function Backends() {
  return (
    <div className="backends" role="img" aria-label="vibing.nvimがNeovimとClaude、Codex、Copilot、Grokをつなぐ図">
      <span className="backends__hub">Neovim</span>
      <ul>
        {backends.map((backend) => (
          <li key={backend}>{backend}</li>
        ))}
      </ul>
    </div>
  );
}

export function Plugins() {
  return (
    <section className="section" id="tools" style={{ '--hm': 2 } as React.CSSProperties} aria-labelledby="tools-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="tools-h">公開中のNeovimプラグイン</h2>
          <p>
            ソースコードはGitHubで公開しています。日本語入力を自動で切り替える{' '}
            <a className="link" href="https://github.com/shabaraba/ime-auto.nvim">ime-auto.nvim</a>{' '}
            もあります。
          </p>
        </div>
        <div className="grid">
          {plugins.map((plugin) => (
            <article key={plugin.name} className="card card--open span-4">
              <h3>
                <a className="link" href={plugin.url}>{plugin.name}</a>
              </h3>
              <p>{plugin.description}</p>
              <div className="panel">
                {plugin.image ? <img className={plugin.name === 'yozakura.nvim' ? 'frame__img frame__img--code' : 'frame__img'} src={plugin.image} alt={plugin.alt} loading="lazy" /> : <Backends />}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
