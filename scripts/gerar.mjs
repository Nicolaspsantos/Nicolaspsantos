// Gera as imagens do perfil (pasta assets/).
// - banner, cartões de projeto e rodapé: saem dos dados deste arquivo. Para mudar um texto, edite aqui e rode de novo.
// - atividade.svg: mapa de contribuições do último ano, lido do GitHub. A automação diária roda este script.
// Uso: GH_TOKEN=<token> node scripts/gerar.mjs
import { writeFileSync, mkdirSync } from 'node:fs';

const USUARIO = 'Nicolaspsantos';
let CAL; // { total, semanas: [[ [data, contagem, nivel], ... ], ... ] }

const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const SANS = "-apple-system,'Segoe UI',Helvetica,Arial,sans-serif";
const MONO = "ui-monospace,Consolas,'Courier New',monospace";
const quebra = (t, n) => { const l=[]; let a=''; for (const p of t.split(' ')) { if ((a+' '+p).trim().length>n) { l.push(a); a=p } else a=(a+' '+p).trim() } l.push(a); return l };

function banner(){
  const prod = [['TikNPS','tiknps.com'],['Bot de Ofertas','Telegram'],['Bot NPS','Discord']];
  const linhas = prod.map(([n,d],i)=>{ const y=96+i*28; return `
    <circle cx="566" cy="${y-5}" r="4" fill="#3DDC97"><animate attributeName="opacity" values="1;.35;1" dur="2.4s" begin="${i*0.5}s" repeatCount="indefinite"/></circle>
    <text x="580" y="${y}" font-family="${SANS}" font-size="14" font-weight="600" fill="#E6EDF7">${esc(n)}</text>
    <text x="790" y="${y}" text-anchor="end" font-family="${MONO}" font-size="11" fill="#6B7C96">${esc(d)}</text>`}).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 846 230" width="846" height="230" role="img">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0B1220"/><stop offset="1" stop-color="#111D38"/></linearGradient>
    <radialGradient id="r" cx="0.82" cy="0.1" r="0.7"><stop offset="0" stop-color="#4F8CFF" stop-opacity=".30"/><stop offset="1" stop-color="#4F8CFF" stop-opacity="0"/></radialGradient>
    <pattern id="p" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#FFFFFF" opacity=".06"/></pattern>
    <clipPath id="c"><rect width="846" height="230" rx="14"/></clipPath>
  </defs>
  <g clip-path="url(#c)">
    <rect width="846" height="230" fill="url(#g)"/><rect width="846" height="230" fill="url(#p)"/><rect width="846" height="230" fill="url(#r)"/>
    <rect x="0" y="0" width="5" height="230" fill="#4F8CFF"/>
  </g>
  <rect x="40" y="36" width="296" height="26" rx="13" fill="#3DDC97" fill-opacity=".12" stroke="#3DDC97" stroke-opacity=".45"/>
  <circle cx="56" cy="49" r="4" fill="#3DDC97"/>
  <text x="68" y="53.5" font-family="${SANS}" font-size="12.5" font-weight="600" fill="#3DDC97">Aberto a vagas júnior e estágio remoto</text>
  <text x="38" y="118" font-family="${SANS}" font-size="44" font-weight="700" fill="#FFFFFF" letter-spacing="-1">Nícolas Santos</text>
  <text x="40" y="150" font-family="${SANS}" font-size="17" fill="#C5D2E6">Desenvolvedor full-stack</text>
  <text x="40" y="174" font-family="${SANS}" font-size="15" fill="#8FA2BF">Bots, automação e ferramentas para streamers</text>
  <text x="40" y="204" font-family="${MONO}" font-size="12.5" fill="#4F8CFF">$ quantiron.com.br</text>
  <rect x="540" y="34" width="270" height="162" rx="10" fill="#0A101C" fill-opacity=".72" stroke="#22314D"/>
  <text x="560" y="62" font-family="${MONO}" font-size="11" fill="#8FA2BF" letter-spacing="1.5">EM PRODUÇÃO</text>
  <line x1="560" y1="72" x2="790" y2="72" stroke="#22314D"/>${linhas}
  <line x1="560" y1="166" x2="790" y2="166" stroke="#22314D"/>
  <text x="560" y="184" font-family="${MONO}" font-size="10.5" fill="#6B7C96">VPS próprio · Docker · Traefik</text>
</svg>`;
}

function card(p){
  let x = 20; const tags = p.tags.map(t=>{ const w = Math.round(t.length*6.7+18); const s = `
    <rect x="${x}" y="108" width="${w}" height="22" rx="11" fill="#16233B"/>
    <text x="${x+w/2}" y="123" text-anchor="middle" font-family="${MONO}" font-size="11" fill="#9DB4D6">${esc(t)}</text>`; x += w+6; return s }).join('');
  const noAr = p.status === 'no ar';
  const cor = noAr ? '#3DDC97' : '#8FA2BF';
  const sw = noAr ? 62 : 70;
  const desc = quebra(p.desc, 54).slice(0,2).map((l,i)=>`<text x="20" y="${66+i*19}" font-family="${SANS}" font-size="13.5" fill="#9FB0C8">${esc(l)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 416 150" width="416" height="150" role="img">
  <rect x=".5" y=".5" width="415" height="149" rx="12" fill="#0B1220" stroke="#22314D"/>
  <rect x="20" y="22" width="4" height="18" rx="2" fill="#4F8CFF"/>
  <text x="32" y="37" font-family="${SANS}" font-size="17" font-weight="700" fill="#FFFFFF">${esc(p.nome)}</text>
  <rect x="${396-sw}" y="21" width="${sw}" height="21" rx="10.5" fill="${cor}" fill-opacity=".12" stroke="${cor}" stroke-opacity=".4"/>
  ${noAr?`<circle cx="${396-sw+12}" cy="31.5" r="3" fill="${cor}"/>`:''}
  <text x="${noAr?396-sw+20:396-sw/2}" y="35.5" ${noAr?'':'text-anchor="middle"'} font-family="${SANS}" font-size="11" font-weight="600" fill="${cor}">${p.status}</text>
  ${desc}${tags}
</svg>`;
}

function rodape(){
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 846 54" width="846" height="54" role="img">
  <rect x=".5" y=".5" width="845" height="53" rx="12" fill="#0B1220" stroke="#22314D"/>
  <text x="423" y="32" text-anchor="middle" font-family="${SANS}" font-size="14" fill="#9FB0C8">Tem um projeto ou uma vaga? <tspan fill="#4F8CFF" font-weight="600">Vamos conversar → quantiron.com.br</tspan></text>
</svg>`;
}

const projetos = [
  {nome:'TikNPS', link:'https://tiknps.com', status:'no ar', desc:'SaaS para lives do TikTok: alertas, metas e jogos no OBS, com contas e planos via Pix.', tags:['Node.js','React','Socket.IO']},
  {nome:'Bot de Ofertas', status:'no ar', desc:'Bot de afiliados no Telegram que garimpa ofertas e publica com link de afiliado.', tags:['TypeScript','Node.js','PostgreSQL']},
  {nome:'Bot NPS', status:'no ar', desc:'Bot de Discord com música, alertas de live, XP com ranking e proteção de contas.', tags:['Python','discord.py','SQLite']},
  {nome:'Roleta para lives', status:'no ar', desc:'Roleta interativa para streamers, com backend próprio, login e histórico.', tags:['JavaScript','Node.js','API REST']},
  {nome:'Timer Subathon', status:'no ar', desc:'Cronômetro de subathon ligado aos overlays da live, atualizado em tempo real.', tags:['JavaScript','WebSocket']},
];

function atividade(){
  const dias = CAL.semanas.flat();
  let maior=0, run=0; for (const d of dias){ run = d[1]>0 ? run+1 : 0; if (run>maior) maior=run }
  let i = dias.length-1; if (dias[i][1]===0) i--; let atual=0; while (i>=0 && dias[i][1]>0){ atual++; i-- }
  const cor = ['#141F33','#1C3D73','#2A5DB0','#4F8CFF','#A9C8FF'];
  const meses = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
  const X0=62, Y0=92, P=14;
  // blocos caindo: quadradinhos do mapa despencam e montam o letreiro "NPS"
  const dia = d => new Date(d[0]+'T12:00:00').getDay();
  const LETRAS = [
    ['XX...XX','XXX..XX','XXX..XX','XXXX.XX','XX.X.XX','XX.XXXX','XX..XXX','XX..XXX','XX...XX'],
    ['XXXXX.','XXXXXX','XX..XX','XX..XX','XXXXXX','XXXXX.','XX....','XX....','XX....'],
    ['.XXXXX','XXXXXX','XX....','XXXX..','.XXXX.','..XXXX','....XX','XXXXXX','XXXXX.']];
  const LX = 263, LY = 238, DUR = 16;
  let vagas = [], col0 = 0;
  LETRAS.forEach(L => { L.forEach((lin,r) => [...lin].forEach((ch,c) => { if (ch==='X') vagas.push([col0+c, r]) })); col0 += L[0].length + 2 });
  vagas.sort((a,b) => b[1]-a[1] || a[0]-b[0]);              // enche de baixo para cima, como blocos empilhando
  const cheios = []; CAL.semanas.forEach((sem,w) => sem.forEach(d => { if (d[1]>0) cheios.push([w, dia(d), d[2]]) }));
  const M = vagas.length, quando = {};
  let cobra = vagas.map(([c,r]) => `<rect x="${LX+c*P}" y="${LY+r*P}" width="11" height="11" rx="2.5" fill="${cor[0]}"/>`).join('');
  const f = n => n.toFixed(4);
  for (let i=0; i<M && cheios.length; i++){
    const si = Math.floor(i*cheios.length/M), [w,g,nv] = cheios[si];   // com poucos dias coloridos, o mesmo quadradinho solta 2 blocos de uma vez
    const t0 = 0.05 + si/cheios.length*0.55, t1 = t0 + 0.09; if (quando[w+','+g] === undefined) quando[w+','+g] = t0;
    const sx = X0+w*P, sy = Y0+g*P, dx = LX+vagas[i][0]*P - sx, dy = LY+vagas[i][1]*P - sy;
    cobra += `<g><animateTransform attributeName="transform" type="translate" values="0 0;0 0;${dx} 0;${dx} 0" keyTimes="0;${f(t0)};${f(t1)};1" dur="${DUR}s" repeatCount="indefinite"/>
      <rect x="${sx}" y="${sy}" width="11" height="11" rx="2.5" fill="${cor[Math.max(nv,2)]}" opacity="0">
      <animateTransform attributeName="transform" type="translate" calcMode="spline" keySplines="0 0 1 1;.6 0 1 .5;0 0 1 1" values="0 0;0 0;0 ${dy};0 ${dy}" keyTimes="0;${f(t0)};${f(t1)};1" dur="${DUR}s" repeatCount="indefinite"/>
      <animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${f(t0-0.0005)};${f(t0)};0.9;0.95;1" dur="${DUR}s" repeatCount="indefinite"/></rect></g>`;
  }
  let cel='', rot='', ult=-1;
  CAL.semanas.forEach((sem,w)=>{
    const m = +sem[0][0].slice(5,7)-1;
    if (m!==ult && sem.length===7 && +sem[0][0].slice(8,10)<=7 && w<CAL.semanas.length-2){ rot += `<text x="${X0+w*P}" y="${Y0-8}" font-family="${SANS}" font-size="11" fill="#8FA2BF">${meses[m]}</text>`; ult=m }
    sem.forEach(d=>{ const g=dia(d), q=quando[w+','+g];
      const come = q===undefined ? '' : `<animate attributeName="fill" calcMode="discrete" values="${cor[d[2]]};${cor[0]};${cor[d[2]]}" keyTimes="0;${f(q)};0.95" dur="${DUR}s" repeatCount="indefinite"/>`;
      cel += `<rect x="${X0+w*P}" y="${Y0+g*P}" width="11" height="11" rx="2.5" fill="${cor[d[2]]}">${come}</rect>` });
  });
  const num = (x,n,t,c) => `<text x="${x}" y="50" font-family="${SANS}"><tspan font-size="24" font-weight="700" fill="${c}">${n}</tspan><tspan dx="8" font-size="13" fill="#9FB0C8">${t}</tspan></text>`;
  const leg = cor.map((c,k)=>`<rect x="${722+k*15}" y="203" width="11" height="11" rx="2.5" fill="${c}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 846 392" width="846" height="392" role="img">
  <rect x=".5" y=".5" width="845" height="391" rx="12" fill="#0B1220" stroke="#22314D"/>
  ${num(28, CAL.total.toLocaleString('pt-BR'), 'contribuições no último ano', '#FFFFFF')}
  ${num(400, atual, 'dias seguidos agora', '#3DDC97')}
  ${num(640, maior, 'maior sequência', '#4F8CFF')}
  ${rot}
  <text x="28" y="${Y0+P+9.5}" font-family="${SANS}" font-size="11" fill="#6B7C96">seg</text>
  <text x="28" y="${Y0+3*P+9.5}" font-family="${SANS}" font-size="11" fill="#6B7C96">qua</text>
  <text x="28" y="${Y0+5*P+9.5}" font-family="${SANS}" font-size="11" fill="#6B7C96">sex</text>
  ${cel}
  ${cobra}
  <text x="714" y="213" text-anchor="end" font-family="${SANS}" font-size="11" fill="#6B7C96">menos</text>${leg}
  <text x="800" y="213" font-family="${SANS}" font-size="11" fill="#6B7C96">mais</text>
</svg>`;
}

async function lerContribuicoes(){
  const token = process.env.GH_TOKEN;
  if (!token) throw new Error('Defina GH_TOKEN');
  const query = `{user(login:"${USUARIO}"){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}`;
  const r = await fetch('https://api.github.com/graphql', { method:'POST', headers:{ authorization:'bearer '+token, 'content-type':'application/json', 'user-agent':'perfil-readme' }, body: JSON.stringify({ query }) });
  const j = await r.json();
  if (!r.ok || j.errors) throw new Error('GitHub respondeu com erro: ' + JSON.stringify(j.errors || r.status));
  const c = j.data.user.contributionsCollection.contributionCalendar;
  const nivel = { NONE:0, FIRST_QUARTILE:1, SECOND_QUARTILE:2, THIRD_QUARTILE:3, FOURTH_QUARTILE:4 };
  return { total: c.totalContributions, semanas: c.weeks.map(w => w.contributionDays.map(d => [d.date, d.contributionCount, nivel[d.contributionLevel]])) };
}

const slug = s => s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
mkdirSync('assets', { recursive:true });
writeFileSync('assets/banner.svg', banner());
writeFileSync('assets/rodape.svg', rodape());
for (const p of projetos) writeFileSync(`assets/projeto-${slug(p.nome)}.svg`, card(p));
CAL = await lerContribuicoes();
writeFileSync('assets/atividade.svg', atividade());
console.log(`ok: ${CAL.total} contribuições, ${CAL.semanas.flat().filter(d=>d[1]>0).length} dias com atividade`);
