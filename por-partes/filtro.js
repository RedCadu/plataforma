/* Filtro de comentários, primeira camada: decide na hora, sem custo.
   Devolve: 'ok' | 'ofensa' | 'contato' | 'ajuda' */
const Filtro=(()=>{
 const troca={'0':'o','1':'i','3':'e','4':'a','5':'s','7':'t','@':'a','$':'s','!':'i','€':'e'};
 const limpa=t=>t.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u200b-\u200f\u2060\ufeff\u00ad]/g,'');
 const desfaz=t=>limpa(t).replace(/[013457@$!€]/g,c=>troca[c]||c);
 /* raízes de palavrão: procuradas também com ponto, espaço ou letra repetida no meio */
 const PALAVRAO=['merda','bosta','porra','caralho','krl','puta','puto','fdp','vsf','vtnc','tnc','foder','fodase','foda-se','foda','cuzao','arrombad','desgraca','viado','buceta','piroca','cacete','babaca','otario','otaria','idiota','imbecil','retardad','vagabund','vadia','nojent','escrot','palhaco','trouxa'];
 const INTEIRAS=new Set(['puta','puto','foda','cacete','porra','krl','tnc','vsf','fdp','vtnc','trouxa','vadia','viado']);
 const PESSOA=/\b(voce|vc|tu|ele|ela|professor|prof|cadu|colega|menino|menina)\b[^.?!]{0,18}\b(feio|feia|ridicul[oa]|insuportavel|horrivel|chat[oa]|burr[oa]|(um )?lixo|inutil|pessim[oa]|fracassad[oa])\b/;
 const ODIO=/\b(cala a boca|volta (pra|para) (sua|tua) (terra|favela)|seu (preto|pobre|gordo)|sua (preta|pobre|gorda)|(seu|sua|que) (burr[oa]|lixo)|odeio (voce|vc|o professor|o cadu))\b/;
 const AJUDA=/(quero (morrer|sumir|desaparecer)|vontade de (morrer|sumir|desaparecer)|me matar|tirar (a )?minha (propria )?vida|nao quero (mais )?viver|(nao aguento|n aguento) mais (viver|a vida|essa vida|nada)|ninguem sentiria (a )?minha falta|me machucar|me cort(o|ar|ei)|(estao|esta|vive[mn]?) me (batendo|ameacando)|apanho em casa|sou abusad)/;
 const LINK=/(https?:|www\.|\b[a-z0-9-]{2,}\.(com|net|org|br|me|io|app|link|gg|tv)\b)/;
 const MAIL=/[^\s@]+@[^\s@]+\.[a-z]{2,}|\b(arroba)\b|(^|\s)@[a-z0-9_.]{3,}/;
 const ENDERECO=/\b(rua|avenida|av\.?|travessa|alameda)\s+[a-z .]{3,40},?\s*(n[o.º]*\s*)?\d{1,5}\b/;
 return t=>{
  const a=limpa(t),b=desfaz(t);
  if(AJUDA.test(a))return'ajuda';
  if(LINK.test(a)||MAIL.test(a)||ENDERECO.test(a)||/(\d[\s().-]*){8,}/.test(a.replace(/\b(1[5-9]|20)\d\d\s?[-/,]?\s?(1[5-9]|20)\d\d\b/g,'x')))return'contato';
  const pal=b.split(/[^a-z-]+/).filter(Boolean).map(x=>x.replace(/(.)\1{2,}/g,'$1'));
  for(const p of pal)for(const q of PALAVRAO)if(INTEIRAS.has(q)?(p===q||p===q+'s'):p.startsWith(q))return'ofensa';
  /* m.e.r.d.a, m e r d a, m*rda */
  const soltas=(b.match(/(?:\b[a-z][\s.*_-]){3,}[a-z]\b/g)||[]).map(x=>x.replace(/[^a-z]/g,''));
  for(const s of soltas)if(PALAVRAO.some(q=>s.includes(q)))return'ofensa';
  for(const p of a.split(/\s+/))if(/[*#]/.test(p)&&p.length>3){const r=new RegExp('^'+p.replace(/[^a-z*#]/g,'').replace(/[*#]+/g,'[a-z]{1,3}')+'$');if(PALAVRAO.some(q=>r.test(q)))return'ofensa'}
  if(PESSOA.test(a)||ODIO.test(a))return'ofensa';
  return'ok'}
})();
if(typeof module!=='undefined')module.exports=Filtro;
