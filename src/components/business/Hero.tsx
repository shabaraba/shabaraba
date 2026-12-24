import { Arrow } from './Arrow';
import { EditorWindow } from './EditorWindow';
import { contactFormUrl, mainAction } from './content';

export function Hero() {
  return (
    <section className="hero hero--centred" data-enter="" aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text">
          <div className="hero__c">
            <h1 id="hero-h">
              <span className="phrase">アプリと</span>
              <span className="phrase">開発ツールの</span>
              <span className="phrase">ShabaDev</span>
            </h1>
            <p className="hero__lead">
              Webサービス3つとNeovimプラグイン4つを公開している個人事業です。開発のご相談も受け付けています。
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href={contactFormUrl}>{mainAction}<Arrow /></a>
              <a className="btn btn--secondary" href="#products">製品を見る</a>
            </div>
          </div>
          <EditorWindow />
        </div>
      </div>
    </section>
  );
}
