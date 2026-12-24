import { career } from './content';

export function Profile() {
  return (
    <section className="section" id="profile" aria-labelledby="profile-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="profile-h">代表しゃばの経験分野</h2>
          <p>2017年からメーカーと事業会社で、ソフトウェアの開発と品質の仕事をしてきました。</p>
        </div>
        <ul className="rows rows--spec career">
          {career.map((item) => (
            <li key={item.field}>
              <span className="rows__name">{item.field}</span>
              <span className="rows__value">{item.work}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
