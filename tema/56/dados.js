/* Tema 56 · Crise climática no Pantanal (UEMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'manoel',a:'Manoel de Barros',b:'Livro de Pré-Coisas',r:'A água que inspirou o poeta hoje falta, e o fogo ocupa o lugar dela.',m:'O poeta pantaneiro descreve a planície como lugar das águas, do tempo lento e dos bichos miúdos.',p:'Introdução',c:'br'},
 {o:'novela',a:'Benedito Ruy Barbosa',b:'Pantanal (telenovela)',r:'O ciclo das águas, antes previsível, tornou-se instável.',m:'A novela levou ao país inteiro a vida pantaneira guiada pelo ciclo da cheia e da seca.',p:'Introdução',c:'la'},
 {o:'arvorelei',a:'Código Florestal',b:'Regra própria para a planície',r:'O Pantanal já tem uma proteção rara entre os biomas do Brasil.',m:'A lei permite na planície pantaneira apenas a exploração ecologicamente sustentável.',p:'Lado 1',c:'gr'},
 {o:'nelson',a:'Nelson Rodrigues',b:'O Óbvio Ululante',r:'A fumaça cobre Campo Grande todo ano e já não espanta ninguém.',m:'O cronista mostra que o óbvio grita, e ninguém enxerga.',p:'Lado 2, caminho A',c:'br'},
 {o:'freyre',a:'Gilberto Freyre',b:'Nordeste',r:'A terra solta do planalto desce e entope os rios do Pantanal.',m:'O sociólogo mostra como a monocultura devastou matas e matou rios.',p:'Lado 2, caminho B',c:'cr'},
 {o:'sergio',a:'Sérgio Buarque de Holanda',b:'Raízes do Brasil',r:'O fogo ainda é o atalho mais barato para limpar o pasto.',m:'O historiador descreve a herança de explorar a terra pelo proveito imediato, com o fogo como atalho.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'A fumaça virou estação do ano',d:'Todo ano ela cobre as cidades, lota os postos e parece normal.',a:3,p:'A fumaça fora do calendário',e:[['Pede','que a fumaça deixe de ser aceita como normal em MS'],['Vantagem','o ar volta a ser saudável nas cidades']]},
 B:{t:'O problema nasce no planalto',d:'O desmatamento nas cabeceiras leva terra para rios como o Taquari.',a:4,p:'O cuidado começa nas nascentes',e:[['Pede','que a proteção do Pantanal alcance o planalto, onde nascem os rios'],['Vantagem','o pulso das águas segue regendo a planície']]},
 C:{t:'O fogo começa no pasto',d:'A queima para limpar o pasto escapa e invade áreas protegidas.',a:5,p:'O fogo deixa de ser atalho',e:[['Pede','que a queimada deixe de ser o jeito mais barato de limpar o pasto'],['Vantagem','a planície deixa de arder a cada seca']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei proteja a planície, os efeitos da crise climática chegam ao Pantanal sul-mato-grossense pelo planalto, onde nascem os rios.'],
 ['v','De fato, o desmatamento nas cabeceiras solta a terra, a chuva forte, agravada pela crise climática, carrega tudo para o rio Taquari, e o leito sobe. Na planície, a água cobre fazendas e colônias, e famílias inteiras se mudam para a periferia de Corumbá.'],
 ['a','O estrago nascido longe da planície confirma a imagem de Manoel de Barros, em “Livro de Pré-Coisas”, de um Pantanal sem limites, pois o rio leva para dentro do bioma todo dano feito no planalto.'],
 ['g','Assim, a proteção limitada à planície chega tarde, quando a terra do planalto já mudou o caminho das águas.']];
window.TEMA={
 titulo:'Crise climática no Pantanal',selos:['Tema da sala 6','UEMS'],fecho:true,arte:'Planície do Pantanal com a terra rachada, onde a água volta a cada etapa',
 frase:'Os efeitos da <b>crise climática</b> para o contexto do <b>Pantanal sul-mato-grossense</b>',
 fim:'A água voltou à planície',ganhos:{leu:'Um fio de água voltou',visto:'A água subiu mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['O ritmo das águas comanda a vida','A lei protege quem preserva','Um bioma cada vez mais seco','O fogo que chegou à estrada','Rio raso, fogo alto'],
 numeros:[['53%','foi a queda da área alagada média do Pantanal, na comparação de 1985 a 1994 com 2015 a 2025.','MapBiomas, na Agência Brasil, 09/11/2026',1],
  ['7 anos seguidos','de chuva abaixo da média na bacia do Pantanal, de 2019 a 2025.','MapBiomas, na Agência Brasil, 09/11/2026',0],
  ['84%','da área de agropecuária na bacia do Pantanal estava no planalto, em 2025.','MapBiomas, na Agência Brasil, 09/11/2026',1],
  ['61%','do território do Pantanal queimou ao menos uma vez entre 1985 e 2025.','MapBiomas, na Agência Brasil, 09/11/2026',0]],
 lenteFrase:'Os <mark class="m1">efeitos</mark> da <b>crise climática</b> para o contexto do <mark class="m2">Pantanal sul-mato-grossense</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Efeitos” pede consequências: seca, fogo e cheia como faces do mesmo desequilíbrio.'],['Social','Quem é mais afetado?','Ribeirinhos, pescadores, peões, povos indígenas da planície e quem respira a fumaça.'],['Emocional','Que valores estão em jogo?','Orgulho da paisagem, responsabilidade com quem vem depois e cuidado com o que é de todos.']],
 lados:['O Pantanal conta com lei e com ciência próprias','Os extremos avançam mais rápido que a proteção'],
 lado1:'Código Florestal: regra própria para a planície',mapaImg:'manoel',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
