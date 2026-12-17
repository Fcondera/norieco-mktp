import './mascot-hero.css';

/** Hero da página institucional: a ilustração da arara-mascote como fundo, com frases por cima. */
export function MascotHero() {
  const base = import.meta.env.BASE_URL + 'mascote/';
  return <section className="mh-hero" aria-labelledby="mh-title">
    <img className="mh-bg" src={`${base}arara-vila-1536.webp`}
      srcSet={`${base}arara-vila-1200.webp 1200w, ${base}arara-vila-1536.webp 1536w`} sizes="100vw"
      width="1536" height="1024" alt="Arara, a mascote da Nori, com capacete e capa, sobrevoando uma vila ribeirinha às margens de um rio na Amazônia"
      fetchPriority="high" decoding="async" />
    <div className="mh-shade" aria-hidden="true" />
    <div className="mh-copy">
      <h1 id="mh-title">DoNorteHoje Gestão,<br />tudo para seu negócio</h1>
      <p className="mh-hash">#ContrateoNorte</p>
      <p className="mh-sub">Vendas, agenda, estoque, notas fiscais e inteligência artificial no mesmo painel.</p>
      <ul className="mh-tags" aria-label="Para quem é">
        {['Restaurantes', 'Mercados', 'Lojas', 'Hotéis', 'Salões', 'Quadras'].map(tag => <li key={tag}>{tag}</li>)}
      </ul>
      <div className="mh-actions">
        <a className="eco-button" href="#como-funciona">Conhecer o sistema <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>;
}
