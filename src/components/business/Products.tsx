import { products } from './content';

export function Products() {
  return (
    <section className="section" id="products" style={{ '--h': 2 } as React.CSSProperties} data-moment="pinned-chapters" aria-labelledby="products-h">
      <div className="wrap mo-pc__grid">
        <div className="mo-pc__text">
          <h2 id="products-h">自社で開発している製品</h2>
          <ol className="mo-pc__steps">
            {products.map((product) => (
              <li key={product.name} className="mo-pc__step">
                <h3>{product.name}</h3>
                <p>
                  {product.description}{' '}
                  <a className="link" href={product.url}>{product.action}</a>
                </p>
                <figure className="mo-pc__visual">
                  <img src={product.image} alt={product.alt} loading="lazy" />
                </figure>
              </li>
            ))}
          </ol>
        </div>
        <div className="mo-pc__visuals frame" />
      </div>
    </section>
  );
}
