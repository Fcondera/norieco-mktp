import type { ReactNode } from 'react';
import { contactLink } from './lib/core.mjs';
import './business-solutions.css';

/**
 * Recursos do Nori Gestão e segmentos atendidos (página institucional).
 * Textos descrevem o que existe no sistema; o que ainda está em implantação aparece
 * com o selo "Em breve". Edite aqui para ajustar a vitrine comercial.
 */

type IconName = 'pos' | 'calendar' | 'invoice' | 'ai' | 'box' | 'cart' | 'chart' | 'shield' | 'food' | 'shirt' | 'hotel' | 'market' | 'scissors' | 'sparkle' | 'court' | 'check';

const paths: Record<IconName, ReactNode> = {
  pos: <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4M7 9h4M7 12h2" /></>,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M3 10h18M8 3v4M16 3v4M8 14h2M12 14h2M16 14h.01M8 17.500h2" /></>,
  invoice: <><path d="M6 3h9l4 4v14H6z" /><path d="M14 3v5h5M9 12h7M9 15.500h7M9 19h4" /></>,
  ai: <><path d="M12 3l1.800 4.700L18.500 9.500 13.800 11.300 12 16l-1.800-4.700L5.500 9.500l4.700-1.800z" /><path d="M18.500 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8zM5.500 15l.6 1.500 1.500.6-1.500.6-.6 1.500-.6-1.500L3.400 17.100l1.500-.6z" /></>,
  box: <><path d="M3 8l9-5 9 5v8l-9 5-9-5z" /><path d="M3 8l9 5 9-5M12 13v8" /></>,
  cart: <><path d="M3 4h2l2.200 11h10.600L20 7H6.200" /><circle cx="9" cy="19.500" r="1.400" /><circle cx="17" cy="19.500" r="1.400" /></>,
  chart: <><path d="M4 20V4M4 20h16" /><path d="M8 16v-4M12 16V8M16 16v-6" /></>,
  shield: <><path d="M12 3l8 3v6c0 4.500-3.200 7.800-8 9-4.800-1.200-8-4.500-8-9V6z" /><path d="M8.500 12l2.500 2.500 4.500-5" /></>,
  food: <><path d="M6 3v8a2 2 0 0 0 2 2v8M10 3v8M6 7h4M17 3c-2 1.500-3 4-3 7 0 2 1 3 3 3v8" /></>,
  shirt: <><path d="M8 3l-5 4 3 3 2-1.500V21h8V9.500L18 11l3-3-5-4c-.5 1.500-2 2.500-4 2.500S8.500 4.500 8 3z" /></>,
  hotel: <><path d="M3 20V8M3 15h18v5M21 15v-3a3 3 0 0 0-3-3h-7v6" /><circle cx="7" cy="11.500" r="1.800" /></>,
  market: <><path d="M4 9l1.500-5h13L20 9M4 9v11h16V9M4 9c0 1.700 1.300 3 3 3s3-1.300 3-3c0 1.700 1.300 3 3 3s3-1.300 3-3c0 1.700 1.300 3 3 3" /><path d="M10 20v-5h4v5" /></>,
  scissors: <><circle cx="6" cy="6.500" r="2.500" /><circle cx="6" cy="17.500" r="2.500" /><path d="M8 8l12 9M8 16L20 7" /></>,
  sparkle: <><path d="M12 3c.6 4.500 2.500 6.400 7 7-4.500.6-6.400 2.500-7 7-.6-4.500-2.500-6.400-7-7 4.500-.6 6.400-2.500 7-7z" /><path d="M19 17v4M17 19h4" /></>,
  court: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M12 5v14M3 12h4v0M17 12h4M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0" /></>,
  check: <path d="M5 12.500l4.500 4.500L19 7.500" />,
};

function SvgIcon({ name, size = 24 }: { name: IconName; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{paths[name]}</svg>;
}

const highlights = [
  {
    icon: 'ai' as const, status: 'Incluso no Nori Gestão', statusKind: 'ok',
    title: 'Assistente de IA',
    text: 'A Nori IA trabalha com você dentro do painel: cadastra produtos a partir de uma foto de nota, cardápio ou lista de preços, responde dúvidas sobre o sistema e prepara tarefas para você aprovar.',
    points: ['Cadastro de produtos por foto ou print de conversa', 'Nada muda no seu sistema sem a sua confirmação', 'Atendimento automático pelo WhatsApp: em breve'],
    cta: 'Quero ver a IA funcionando', message: 'a assistente de IA do Nori Gestão',
  },
  {
    icon: 'invoice' as const, status: 'Em breve', statusKind: 'soon',
    title: 'Emissor de notas fiscais',
    text: 'Emita NFC-e para o balcão e NFS-e para serviços direto do seu sistema, com o certificado digital A1 da sua empresa. Estamos finalizando os testes com a SEFAZ antes de liberar.',
    points: ['NFC-e (varejo) e NFS-e (serviços)', 'Certificado digital A1 da sua empresa', 'Quer ser dos primeiros? Fale com a gente'],
    cta: 'Quero ser avisado', message: 'o emissor de notas fiscais',
  },
];

const features: { icon: IconName; title: string; text: string }[] = [
  { icon: 'pos', title: 'PDV e caixa', text: 'Vendas rápidas no balcão, leitor de código de barras, fiados, caixa e comprovantes impressos. Continua vendendo mesmo se a internet cair.' },
  { icon: 'calendar', title: 'Agenda e reservas', text: 'Agendamento online para salões, manicures, estética e quadras, e reservas para hotéis e pousadas. O cliente escolhe o horário e você acompanha no painel.' },
  { icon: 'box', title: 'Estoque e compras', text: 'Produtos, insumos, fornecedores e lotes. Saiba o que tem, o que está acabando e o que precisa repor.' },
  { icon: 'cart', title: 'Catálogo e pedidos online', text: 'Seu cardápio ou catálogo com link próprio. Os pedidos chegam direto no painel, com entrega ou retirada.' },
  { icon: 'chart', title: 'Relatórios e financeiro', text: 'Vendas, pagamentos e conferência do caixa em um só lugar, para decidir com número e não com palpite.' },
  { icon: 'shield', title: 'Equipe com permissões', text: 'Cada pessoa vê só o que precisa: caixa, cozinha, estoque, financeiro e entrega. Tudo com registro de quem fez o quê.' },
];

const segments: { icon: IconName; title: string; text: string; tags: string[] }[] = [
  { icon: 'food', title: 'Restaurantes e lanchonetes', text: 'Mesas, comandas, cozinha e delivery no mesmo painel, sem papel correndo entre salão e cozinha.', tags: ['Mesas e comandas', 'Cozinha', 'Delivery'] },
  { icon: 'market', title: 'Mercados e peixarias', text: 'PDV ágil com leitor de código de barras, venda por peso, estoque e controle de fiados.', tags: ['Código de barras', 'Pesagem', 'Fiados'] },
  { icon: 'shirt', title: 'Lojas de roupa', text: 'Vendas no balcão, estoque, cadastro de clientes e um catálogo online para divulgar seus produtos.', tags: ['PDV', 'Estoque', 'Catálogo online'] },
  { icon: 'hotel', title: 'Hotéis e pousadas', text: 'Página de reservas online e painel para acompanhar as reservas, sem depender de planilha.', tags: ['Reservas online', 'Painel de reservas'] },
  { icon: 'scissors', title: 'Salões e manicures', text: 'Agenda online: a cliente escolhe o serviço e o horário, e você organiza o dia no painel.', tags: ['Agenda online', 'Serviços e horários', 'Clientes'] },
  { icon: 'sparkle', title: 'Clínicas de estética', text: 'Agendamento, cadastro de clientes e caixa para atender sem confusão de horários.', tags: ['Agendamento', 'Clientes', 'Caixa'] },
  { icon: 'court', title: 'Quadras esportivas', text: 'Agenda de quadras por horário, controle das reservas e caixa para o dia a dia da arena.', tags: ['Agenda de quadras', 'Reservas', 'Caixa'] },
];

export function BusinessSolutions() {
  const phone = import.meta.env.VITE_SUPPORT_WHATSAPP || '5547992739983';
  const wa = (subject: string) => contactLink(phone, `Olá! Quero conhecer ${subject}.`);
  return <>
    <section id="recursos" className="eco-section bs-section" aria-labelledby="bs-features-title">
      <div className="eco-section-intro">
        <h2 id="bs-features-title">Mais que um sistema de vendas.<br />Um negócio inteiro organizado.</h2>
        <p>Vendas, agenda, estoque, notas fiscais e inteligência artificial trabalhando juntos, no mesmo painel.</p>
      </div>
      <div className="bs-highlights">
        {highlights.map(item => <article className="bs-highlight" key={item.title}>
          <div className="bs-highlight-head">
            <span className="bs-icon bs-icon-lg"><SvgIcon name={item.icon} size={28} /></span>
            <span className={`bs-status bs-status-${item.statusKind}`}>{item.status}</span>
          </div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <ul>{item.points.map(point => <li key={point}><SvgIcon name="check" size={16} />{point}</li>)}</ul>
          <a className="eco-product-link" href={wa(item.message)} target="_blank" rel="noopener noreferrer">{item.cta}<span aria-hidden="true">→</span></a>
        </article>)}
      </div>
      <div className="bs-features">
        {features.map(item => <article className="bs-card" key={item.title}>
          <span className="bs-icon"><SvgIcon name={item.icon} /></span>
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
        {segments.map(item => <a className="bs-segment" key={item.title} href={wa(`o Nori Gestão para ${item.title.toLowerCase()}`)} target="_blank" rel="noopener noreferrer">
          <span className="bs-icon"><SvgIcon name={item.icon} /></span>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <ul className="bs-tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
          <span className="bs-segment-link">Quero para meu negócio<span aria-hidden="true">→</span></span>
        </a>)}
        <a className="bs-segment bs-segment-other" href={wa('o Nori Gestão para o meu negócio')} target="_blank" rel="noopener noreferrer">
          <h3>Seu negócio não está aqui?</h3>
          <p>Conte o que você faz. A gente mostra como o Nori Gestão se encaixa.</p>
          <span className="bs-segment-link">Falar com a equipe<span aria-hidden="true">→</span></span>
        </a>
      </div>
    </section>
  </>;
}
