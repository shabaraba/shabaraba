import { services, technologies } from './content';

export function Services() {
  return (
    <section className="section ground-inverse" id="services" aria-labelledby="services-h">
      <div className="wrap">
        <div className="section-head">
          <h2 id="services-h">開発のご相談で受けていること</h2>
          <p>作りたいものが固まっていない段階でもご相談ください。</p>
        </div>
        <div className="grid grid--top">
          <ul className="rows span-6">
            {services.map((service) => (
              <li key={service.name}>
                <span className="rows__name">{service.name}</span>
                <p>{service.description}</p>
              </li>
            ))}
          </ul>
          <div className="panel technologies span-6 start-7" role="img" aria-label={`使っている技術：${technologies.map((technology) => technology.name).join('、')}`}>
            {technologies.map((technology) => (
              <span key={technology.name}>
                <img src={`/assets/icons/${technology.icon}.svg`} alt="" width="40" height="40" />
                {technology.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
