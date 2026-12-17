import { useEffect, useRef } from 'react';
import type { CSSProperties, PointerEvent, ReactNode } from 'react';
import { contactLink } from './lib/core.mjs';
import './business-solutions.css';

/**
 * Recursos e segmentos da página institucional.
 * Tudo aqui é ilustração própria em SVG/CSS (sem biblioteca de ícones): os recursos
 * são mini-telas animadas e cada segmento tem um objeto desenhado à mão.
 * O que ainda não está liberado aparece com o selo "Em breve".
 */

const vars = (o: Record<string, string>) => o as CSSProperties;

/* ───────────── Mini-telas dos recursos (decorativas) ───────────── */

function AiMock() {
  return <div className="bs-mock bs-chat" aria-hidden="true">
    <div className="bs-msg bs-me">
      <span className="bs-photo"><i /><i /><i /><i /></span>
      <span className="bs-bubble">Cadastra tudo em unidade</span>
    </div>
    <div className="bs-msg bs-ai">
      <img className="bs-orb" src={`${import.meta.env.BASE_URL}mascote/cabeca-piscando-240.webp`} alt="" width="34" height="34" loading="lazy" decoding="async" />
      <div className="bs-bubble">
        <b>Li 12 itens na nota.</b>
        <span className="bs-chips"><i>Arroz 5 kg</i><i>Feijão</i><i>Óleo</i><i>+9</i></span>
        <span className="bs-ok">Confirmar cadastro</span>
      </div>
    </div>
    <div className="bs-typing"><i /><i /><i /></div>
  </div>;
}

const QR = ['1110111', '1010101', '1110111', '0001000', '1101011', '0111010', '1010101'];

function ReceiptMock() {
  return <div className="bs-mock bs-receipt-wrap" aria-hidden="true">
    <div className="bs-receipt">
      <div className="bs-r-head"><b>NFC-e</b><span>Nota do consumidor</span></div>
      <div className="bs-r-lines"><i /><i /><i /></div>
      <div className="bs-r-foot">
        <svg viewBox="0 0 7 7" width="38" height="38" shapeRendering="crispEdges">{QR.flatMap((row, y) => [...row].map((c, x) => c === '1' ? <rect key={`${x}${y}`} x={x} y={y} width="1" height="1" /> : null))}</svg>
        <span className="bs-a1">Certificado A1</span>
      </div>
      <span className="bs-stamp">EM BREVE</span>
    </div>
  </div>;
}

function PdvMock() {
  const rows: [string, string][] = [['Tilápia 1,2 kg', 'R$ 32,00'], ['Gelo 5 kg', 'R$ 9,90'], ['Farinha', 'R$ 7,00']];
  return <div className="bs-mock bs-pdv" aria-hidden="true">
    {rows.map(([name, price], i) => <div className="bs-pdv-row" key={name} style={vars({ '--d': `${i * 0.7}s` })}><span>{name}</span><b>{price}</b></div>)}
    <div className="bs-pdv-total"><span>Total</span><b>R$ 48,90</b><em>Pago</em></div>
    <span className="bs-scan" />
  </div>;
}

const AGENDA = ['a', '', 'b', 'a', '', '', 'b', '', 'new', '', 'a', '', '', 'b', ''];

function AgendaMock() {
  return <div className="bs-mock bs-agenda" aria-hidden="true">
    <div className="bs-ag-days">{['Seg', 'Ter', 'Qua', 'Qui', 'Sex'].map(d => <span key={d}>{d}</span>)}</div>
    <div className="bs-ag-grid">{AGENDA.map((k, i) => <i key={i} className={k ? `bs-slot-${k}` : ''} />)}</div>
  </div>;
}

function StockMock() {
  const rows: [string, number, boolean][] = [['Tilápia', 78, false], ['Arroz', 46, false], ['Gelo', 12, true]];
  return <div className="bs-mock bs-stock" aria-hidden="true">
    {rows.map(([name, w, low], i) => <div className={`bs-stock-row${low ? ' is-low' : ''}`} key={name} style={vars({ '--w': `${w}%`, '--d': `${i * 0.25}s` })}>
      <span>{name}</span><b><u /></b>{low && <em>repor</em>}
    </div>)}
  </div>;
}

function CatalogMock() {
  return <div className="bs-mock bs-cat" aria-hidden="true">
    <div className="bs-phone">
      <div className="bs-ph-top"><i /><span /></div>
      <div className="bs-ph-grid"><i /><i /><i /><i /></div>
    </div>
    <div className="bs-toast"><span className="bs-dot" />Novo pedido</div>
  </div>;
}

function ReportMock() {
  const heights = [34, 52, 40, 66, 58, 80, 94];
  return <div className="bs-mock bs-report" aria-hidden="true">
    <svg viewBox="0 0 240 120" preserveAspectRatio="none">
      {heights.map((h, i) => <rect key={i} className="bs-bar" x={14 + i * 32} y={112 - h} width="20" height={h} rx="5" style={vars({ '--d': `${i * 0.12}s` })} />)}
      <polyline className="bs-trend" pathLength="100" points="24,70 56,54 88,64 120,38 152,46 184,22 216,10" />
      <circle className="bs-trend-dot" cx="216" cy="10" r="5" />
    </svg>
  </div>;
}

function TeamMock() {
  const rows: [string, string, string][] = [['C', 'Caixa', 'vende'], ['K', 'Cozinha', 'prepara'], ['F', 'Financeiro', 'confere']];
  return <div className="bs-mock bs-team" aria-hidden="true">
    {rows.map(([l, role, act], i) => <div className="bs-team-row" key={role} style={vars({ '--d': `${i * 2}s` })}>
      <span className={`bs-avatar bs-av-${i}`}>{l}</span><b>{role}</b><span>{act}</span>
    </div>)}
    <div className="bs-log"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round"><rect className="s-a" x="5" y="11" width="14" height="10" rx="3" /><path className="s-a" d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>tudo fica registrado</div>
  </div>;
}

/* ───────────── Ilustrações dos segmentos ───────────── */

const Cloche = () => <svg viewBox="0 0 120 110" aria-hidden="true">
  <circle className="blob" cx="60" cy="56" r="46" />
  <path className="steam st1" d="M44 30c-5-5 4-8-1-14" /><path className="steam st2" d="M60 28c-5-6 4-9-1-16" /><path className="steam st3" d="M76 30c-5-5 4-8-1-14" />
  <path className="f-a" d="M22 78A38 38 0 0 1 98 78z" /><path d="M30 70A31 31 0 0 1 56 46" stroke="#fff" strokeOpacity=".3" strokeWidth="4" strokeLinecap="round" fill="none" />
  <circle className="f-i" cx="60" cy="38" r="5" /><rect className="f-i" x="12" y="78" width="96" height="7" rx="3.500" /><ellipse className="f-b" cx="60" cy="92" rx="30" ry="4" opacity=".5" />
</svg>;

const FishTag = () => <svg viewBox="0 0 120 110" aria-hidden="true">
  <circle className="blob" cx="60" cy="58" r="46" />
  <g className="fishbob"><path className="f-b" d="M16 62Q42 36 76 58L100 42V82L76 66Q42 88 16 62z" /><path d="M30 56Q46 46 62 56" stroke="#fff" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" fill="none" /><circle className="f-d" cx="32" cy="60" r="3" /><path className="s-d" d="M46 52q-4 10 0 20" strokeWidth="3" strokeLinecap="round" fill="none" /></g>
  <g className="swing" style={vars({ transformOrigin: '92px 10px' })}><path className="s-i" d="M92 10V26" strokeWidth="2" fill="none" /><rect className="f-a" x="80" y="26" width="24" height="26" rx="5" /><circle className="f-d" cx="92" cy="32" r="2.500" /><text x="92" y="47" textAnchor="middle" fontSize="10" fontWeight="800" fontFamily="Arial,sans-serif" className="f-d">R$</text></g>
  <circle className="bub b1" cx="14" cy="38" r="3" /><circle className="bub b2" cx="24" cy="26" r="2" />
</svg>;

const Hanger = () => <svg viewBox="0 0 120 110" aria-hidden="true">
  <circle className="blob" cx="60" cy="58" r="46" />
  <g className="swing" style={vars({ transformOrigin: '60px 14px' })}>
    <path className="s-i" d="M60 38v-6a6 6 0 1 0-6-6" strokeWidth="3" strokeLinecap="round" fill="none" />
    <path className="f-a" d="M34 72l14-6q12 9 24 0l14 6 6 14-10 4-2-6v22H40V84l-2 6-10-4z" />
    <path className="s-i" d="M60 38 22 66q-4 4 2 4h72q6 0 2-4z" strokeWidth="3.500" strokeLinejoin="round" fill="none" />
    <path d="M48 82v18" stroke="#fff" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" />
  </g>
</svg>;

const RoomKey = () => <svg viewBox="0 0 120 110" aria-hidden="true">
  <circle className="blob" cx="60" cy="58" r="46" />
  <path className="s-b" d="M70 30h36M98 30v10M106 30v8" strokeWidth="4" strokeLinecap="round" fill="none" />
  <circle className="s-b" cx="60" cy="30" r="11" strokeWidth="5" fill="none" />
  <g className="swing" style={vars({ transformOrigin: '60px 41px' })}>
    <path className="s-i" d="M60 41v8" strokeWidth="2.500" fill="none" />
    <rect className="f-a" x="38" y="49" width="44" height="54" rx="12" /><circle className="f-d" cx="60" cy="59" r="4" opacity=".7" />
    <text x="60" y="90" textAnchor="middle" fontSize="19" fontWeight="800" fontFamily="Arial,sans-serif" className="f-d">204</text>
  </g>
</svg>;

const Polish = () => <svg viewBox="0 0 120 110" aria-hidden="true">
  <circle className="blob" cx="60" cy="58" r="46" />
  <g className="polish"><rect className="f-b" x="49" y="12" width="22" height="34" rx="6" /><path d="M54 18v22" stroke="#fff" strokeOpacity=".3" strokeWidth="3" strokeLinecap="round" />
    <rect className="f-i" x="53" y="44" width="14" height="12" /><rect className="f-a" x="36" y="54" width="48" height="48" rx="13" /><rect x="46" y="70" width="28" height="18" rx="4" fill="#fff" fillOpacity=".28" /></g>
  <path className="f-a drop" d="M96 22q8 13 0 19-8-6 0-19z" />
  <g className="twinkle"><path className="f-b" d="M22 36c.8 5 3 7.200 8 8-5 .8-7.200 3-8 8-.8-5-3-7.200-8-8 5-.8 7.200-3 8-8z" /></g>
</svg>;

const Stones = () => <svg viewBox="0 0 120 110" aria-hidden="true">
  <circle className="blob" cx="60" cy="58" r="46" />
  <ellipse className="ripple s-b" cx="60" cy="98" rx="38" ry="7" fill="none" strokeWidth="2" />
  <g className="floaty"><ellipse className="f-b" cx="60" cy="90" rx="32" ry="10" /><ellipse className="f-a" cx="60" cy="73" rx="23" ry="9" /><ellipse className="f-i" cx="60" cy="59" rx="14" ry="7" />
    <path className="f-b" d="M60 53Q58 30 38 24q-2 22 22 29z" /><path className="f-a" d="M60 53Q62 34 82 30q0 20-22 23z" /></g>
</svg>;

const Court = () => <svg viewBox="0 0 120 110" aria-hidden="true">
  <circle className="blob" cx="60" cy="58" r="46" />
  <rect className="f-b" opacity=".35" x="10" y="26" width="100" height="66" rx="7" />
  <rect className="s-i" x="10" y="26" width="100" height="66" rx="7" strokeWidth="3" fill="none" />
  <path className="s-i" d="M60 26v66M10 46h16v26H10M110 46H94v26h16" strokeWidth="2.500" fill="none" /><circle className="s-i" cx="60" cy="59" r="11" strokeWidth="2.500" fill="none" />
  <g className="ballx"><g className="bally"><circle className="f-a" cx="18" cy="59" r="6" /><path className="s-d" d="M12.500 57q5.500 3 11 0" strokeWidth="1.500" fill="none" /></g></g>
</svg>;

/* ───────────── Dados ───────────── */

const segments: { cls: string; art: ReactNode; title: string; text: string; tags: string[] }[] = [
  { cls: 's1', art: <Cloche />, title: 'Restaurantes e lanchonetes', text: 'Mesas, comandas, cozinha e delivery no mesmo painel, sem papel correndo entre salão e cozinha.', tags: ['Mesas e comandas', 'Cozinha', 'Delivery'] },
  { cls: 's2', art: <FishTag />, title: 'Mercados e peixarias', text: 'PDV ágil com leitor de código de barras, venda por peso, estoque e controle de fiados.', tags: ['Código de barras', 'Pesagem', 'Fiados'] },
  { cls: 's3', art: <Hanger />, title: 'Lojas de roupa', text: 'Vendas no balcão, estoque, cadastro de clientes e um catálogo online para divulgar seus produtos.', tags: ['PDV', 'Estoque', 'Catálogo online'] },
  { cls: 's4', art: <RoomKey />, title: 'Hotéis e pousadas', text: 'Página de reservas online e painel para acompanhar as reservas, sem depender de planilha.', tags: ['Reservas online', 'Painel de reservas'] },
  { cls: 's5', art: <Polish />, title: 'Salões e manicures', text: 'Agenda online: a cliente escolhe o serviço e o horário, e você organiza o dia no painel.', tags: ['Agenda online', 'Serviços e horários', 'Clientes'] },
  { cls: 's6', art: <Stones />, title: 'Clínicas de estética', text: 'Agendamento, cadastro de clientes e caixa para atender sem confusão de horários.', tags: ['Agendamento', 'Clientes', 'Caixa'] },
  { cls: 's7', art: <Court />, title: 'Quadras esportivas', text: 'Agenda de quadras por horário, controle das reservas e caixa para o dia a dia da arena.', tags: ['Agenda de quadras', 'Reservas', 'Caixa'] },
];

const features: { cls: string; mock: ReactNode; title: string; text: string }[] = [
  { cls: 'f-pdv', mock: <PdvMock />, title: 'PDV e caixa', text: 'Vendas rápidas no balcão, leitor de código de barras, fiados e comprovantes. Continua vendendo mesmo se a internet cair.' },
  { cls: 'f-agenda', mock: <AgendaMock />, title: 'Agenda e reservas', text: 'Salões, manicures, estética, quadras e hotéis: o cliente escolhe o horário e você acompanha tudo no painel.' },
  { cls: 'f-stock', mock: <StockMock />, title: 'Estoque e compras', text: 'Produtos, insumos, fornecedores e lotes. Saiba o que tem, o que está acabando e o que precisa repor.' },
  { cls: 'f-cat', mock: <CatalogMock />, title: 'Catálogo e pedidos online', text: 'Seu cardápio ou catálogo com link próprio. Os pedidos chegam direto no painel, com entrega ou retirada.' },
  { cls: 'f-report', mock: <ReportMock />, title: 'Relatórios e financeiro', text: 'Vendas, pagamentos e conferência do caixa em um só lugar, para decidir com número e não com palpite.' },
  { cls: 'f-team', mock: <TeamMock />, title: 'Equipe com permissões', text: 'Cada pessoa vê só o que precisa: caixa, cozinha, estoque, financeiro e entrega.' },
];

export function BusinessSolutions() {
  const root = useRef<HTMLDivElement>(null);
  const phone = import.meta.env.VITE_SUPPORT_WHATSAPP || '5547992739983';
  const wa = (subject: string) => contactLink(phone, `Olá! Quero conhecer ${subject}.`);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const targets = el.querySelectorAll<HTMLElement>('.bs-reveal');
    if (!('IntersectionObserver' in window)) { targets.forEach(t => { t.dataset.in = 'true'; }); return; }
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      (e.target as HTMLElement).dataset.in = String(e.isIntersecting);
    }), { threshold: .18 });
    targets.forEach(t => io.observe(t));
    return () => io.disconnect();
  }, []);

  // Luz que acompanha o mouse dentro do cartão.
  function spot(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== 'mouse') return;
    const card = (event.target as HTMLElement).closest<HTMLElement>('.bs-spot');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - r.left}px`);
    card.style.setProperty('--my', `${event.clientY - r.top}px`);
  }

  return <div ref={root} onPointerMove={spot}>
    <section id="recursos" className="eco-section bs-section" aria-labelledby="bs-features-title">
      <div className="eco-section-intro">
        <h2 id="bs-features-title">Mais que um sistema de vendas.<br />Um negócio inteiro organizado.</h2>
        <p>Vendas, agenda, estoque, notas fiscais e inteligência artificial trabalhando juntos, no mesmo painel.</p>
      </div>

      <div className="bs-bento">
        <article className="bs-card bs-spot bs-reveal bs-ai-card">
          <div className="bs-ai-copy">
            <span className="bs-status bs-status-ok">Incluso no Nori Gestão</span>
            <h3>Assistente de IA</h3>
            <p>A Nori IA trabalha com você dentro do painel: cadastra produtos a partir de uma foto de nota, cardápio ou lista de preços, responde dúvidas sobre o sistema e prepara tarefas para você aprovar.</p>
            <ul className="bs-points">
              <li>Cadastro de produtos por foto ou print de conversa</li>
              <li>Nada muda no seu sistema sem a sua confirmação</li>
              <li>Atendimento automático pelo WhatsApp: em breve</li>
            </ul>
            <a className="eco-product-link" href={wa('a assistente de IA do Nori Gestão')} target="_blank" rel="noopener noreferrer">Quero ver a IA funcionando<span aria-hidden="true">→</span></a>
          </div>
          <AiMock />
        </article>

        <article className="bs-card bs-spot bs-reveal bs-fiscal-card">
          <ReceiptMock />
          <span className="bs-status bs-status-soon">Em breve</span>
          <h3>Emissor de notas fiscais</h3>
          <p>NFC-e para o balcão e NFS-e para serviços direto do seu sistema, com o certificado digital A1 da sua empresa. Estamos finalizando os testes com a SEFAZ antes de liberar.</p>
          <a className="eco-product-link" href={wa('o emissor de notas fiscais')} target="_blank" rel="noopener noreferrer">Quero ser avisado<span aria-hidden="true">→</span></a>
        </article>

        {features.map(item => <article className={`bs-card bs-spot bs-reveal bs-feature ${item.cls}`} key={item.title}>
          {item.mock}
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>)}
      </div>
    </section>

    <section id="segmentos" className="eco-section bs-section bs-segments-section" aria-labelledby="bs-segments-title">
      <div className="eco-section-intro">
        <h2 id="bs-segments-title">Feito para o seu<br />tipo de negócio.</h2>
        <p>Cada segmento usa só o que precisa. Escolha o seu e fale com a gente.</p>
      </div>
      <div className="bs-segments">
        {segments.map(item => <a className={`bs-segment bs-spot bs-reveal ${item.cls}`} key={item.title} href={wa(`o Nori Gestão para ${item.title.toLowerCase()}`)} target="_blank" rel="noopener noreferrer">
          <div className="bs-art">{item.art}</div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <ul className="bs-tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          <span className="bs-segment-link">Quero para meu negócio<span aria-hidden="true">→</span></span>
        </a>)}
        <a className="bs-segment bs-spot bs-reveal bs-segment-other s8" href={wa('o Nori Gestão para o meu negócio')} target="_blank" rel="noopener noreferrer">
          <div className="bs-art"><img className="bs-mascot-head" src={`${import.meta.env.BASE_URL}mascote/cabeca-curiosa-320.webp`} alt="" width="104" height="104" loading="lazy" decoding="async" /></div>
          <h3>Seu negócio não está aqui?</h3>
          <p>Conte o que você faz. A gente mostra como o Nori Gestão se encaixa.</p>
          <span className="bs-segment-link">Falar com a equipe<span aria-hidden="true">→</span></span>
        </a>
      </div>
    </section>

    <section className="bs-banner bs-reveal" aria-labelledby="bs-banner-title">
      <div className="bs-banner-copy">
        <span className="bs-status bs-status-ok">Feito no Amazonas</span>
        <h2 id="bs-banner-title">Do balcão<br />ao Amazonas.</h2>
        <p>Do comércio da esquina ao negócio ribeirinho: o Nori Gestão foi pensado para a realidade de quem vende por aqui, com a sua cidade em primeiro lugar.</p>
        <a className="eco-button" href={wa('o Nori Gestão')} target="_blank" rel="noopener noreferrer">Falar com a equipe</a>
      </div>
      <picture className="bs-banner-art">
        <source media="(max-width: 760px)" srcSet={`${import.meta.env.BASE_URL}mascote/arara-vila-720.webp`} />
        <img src={`${import.meta.env.BASE_URL}mascote/arara-vila-1200.webp`} width="1200" height="800" loading="lazy" decoding="async" alt="Arara, a mascote da Nori, com capacete e capa, sobrevoando uma vila ribeirinha às margens de um rio na Amazônia" />
      </picture>
    </section>
  </div>;
}
