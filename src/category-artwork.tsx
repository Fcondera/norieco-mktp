import type {CSSProperties} from 'react';
import {Icon} from './ui';

const artwork:Record<string,[string,string]>={
 explorar:['compass','#79e2fc'], restaurantes:['food','#ffad66'], lanches:['burger','#ffb44e'],
 bares:['drink','#f2ad7f'], roupas:['shirt','#8de6fc'], mercados:['basket','#60db9a'],
 farmacias:['pharmacy','#64dfd5'], balnearios:['beach','#58d2f4'], diversao:['gamepad','#7fe3fc'],
 'por do sol':['sunset','#ffad65'], passeios:['compass','#8fb3ff'], beleza:['scissors','#f1b58d'],
 servicos:['tools','#85e0f7'], peixarias:['fish','#57d3ee'], conveniencias:['bottle','#7bdc9e'],
};
export function CategoryArtwork({name,fallback='shop'}:{name:string;fallback?:string}) {
  const key=name.normalize('NFD').replace(/\p{M}/gu,'').trim().toLowerCase();
  const [icon,color]=artwork[key]??[fallback,'#79e2fc'];
  return <span className="mkt-category-art" aria-hidden="true" style={{'--category-glow':color} as CSSProperties}><Icon name={icon} size={48}/></span>;
}
