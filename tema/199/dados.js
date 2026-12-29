/* Tema para casa 78 · COP 30 (UNESP). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'machado',a:'Machado de Assis',b:'Esaú e Jacó',r:'Trocar a placa não basta: é preciso mudar o que há dentro da loja.',m:'No romance, um confeiteiro teme pela placa “Confeitaria do Império” quando o regime muda, e a loja segue igual.',p:'Introdução',c:'br'},
 {o:'eco92',a:'Eco-92',b:'Conferência da ONU no Rio',r:'Décadas depois, o Brasil voltou a receber o mundo e a mesma cobrança.',m:'No Rio de Janeiro, os países abriram para assinatura a Convenção do Clima, origem das COPs.',p:'Introdução',c:'la',semDe:true},
 {o:'arvorelei',a:'Constituição Federal',b:'Meio ambiente equilibrado',r:'Proteger a Amazônia já é dever, e a COP 30 deu força a ele.',m:'A Constituição garante o meio ambiente equilibrado e trata a Floresta Amazônica como patrimônio nacional.',p:'Lado 1',c:'gr'},
 {o:'krenak',a:'Ailton Krenak',b:'Ideias para Adiar o Fim do Mundo',r:'A palavra “sustentável” pode esconder a mesma exploração.',m:'O pensador indígena critica o mito da sustentabilidade, usado por empresas para justificar o ataque à natureza.',p:'Lado 2, caminho A',c:'br'},
 {o:'faoro',a:'Raymundo Faoro',b:'Os Donos do Poder',r:'Quem lucra com o petróleo também se senta à mesa do clima.',m:'O jurista mostra como um grupo restrito usa o poder público a favor dos próprios interesses.',p:'Lado 2, caminho B',c:'cr'},
 {o:'bispo',a:'Nêgo Bispo',b:'A Terra Dá, a Terra Quer',r:'Quem sabe cuidar da terra ainda fala pouco nas decisões.',m:'O pensador quilombola opõe o saber das comunidades, que convivem com a terra, ao desenvolvimento que a esgota.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Discurso verde',d:'O anúncio mostra a floresta, e a empresa planeja novos poços.',a:3,p:'Palavra com prática',e:[['Pede','que governos e empresas façam na economia o que prometem no palco'],['Vantagem','a conferência deixa de ser vitrine, e a poluição diminui']]},
 B:{t:'Lucro à mesa',d:'O setor do petróleo circula na sala em que se discute o clima.',a:4,p:'Mesa sem dono',e:[['Pede','que a negociação do clima tenha limite e transparência para a pressão das empresas'],['Vantagem','a decisão pensa em quem sofre com a seca e a enchente']]},
 C:{t:'Floresta sem voz',d:'A liderança indígena canta na abertura e fica fora da decisão.',a:5,p:'Floresta com voz',e:[['Pede','que os povos da floresta decidam junto, e não só apareçam na foto'],['Vantagem','quem conserva a Amazônia ajuda a escrever a regra']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a conferência de Belém tenha sido uma oportunidade histórica, a distância entre o discurso e a prática dá motivo para falar em hipocrisia.'],
 ['v','De fato, durante o encontro, um ribeirinho ouviu no rádio promessas de proteger a floresta. Da canoa, ele via a fumaça de uma queimada na outra margem e contava mais um mês de rio baixo.'],
 ['a','A fumaça na outra margem reforça o alerta do climatologista Carlos Nobre, para quem a Amazônia está muito perto de um ponto sem retorno, no qual a floresta deixaria de se recuperar sozinha.'],
 ['g','Assim, o encontro só terá valido a pena se a promessa feita no palco chegar à margem do rio antes do fogo.']];
window.TEMA={
 titulo:'COP 30',selos:['Tema para casa 78','UNESP'],fecho:true,arte:'Folha de acordo que cria raízes e vira árvore, um pedaço a cada etapa',
 frase:'<b>COP 30</b>: <b>hipocrisia</b> ou <b>oportunidade</b>?',
 fim:'O acordo virou floresta',ganhos:{leu:'A primeira raiz saiu do papel',visto:'Mais um galho saiu do papel'},
 videos:['metade','citou','isso','ademais'],
 textos:['A floresta recebeu o mundo','O discurso contra a prática','Muitos acordos, mais calor'],
 numeros:[['3.335 km²','foram desmatados na Amazônia entre agosto de 2025 e julho de 2026, uma queda de 41,8% em relação ao período anterior.','Inpe, no Portal Amazônia, 17/10/2026',1],
  ['1 em cada 25','credenciados para a COP 30 representava a indústria de combustíveis fósseis.','Kick Big Polluters Out, na Agência Pública, 14/11/2025',0],
  ['Mais de US$ 6,7 bilhões','foram mobilizados na primeira fase do fundo para as florestas tropicais.','Agência Gov, 23/11/2025',1]],
 lenteFrase:'<mark class="m2">COP 30</mark>: <b>hipocrisia</b> <mark class="m1">ou</mark> <b>oportunidade</b>?',
 lentes:[['Cognitivo','O que a frase pede?','“Ou” pede uma posição: a COP 30 foi discurso vazio ou chance de mudança?'],['Social','Quem é mais afetado?','Povos da floresta e países pobres, que poluem pouco e sofrem muito.'],['Emocional','Que valores estão em jogo?','Coerência, responsabilidade e cuidado com o futuro.']],
 lados:['A COP 30 pôs a Amazônia no centro do debate','Sem mudança na economia, a promessa vira hipocrisia'],
 lado1:'Constituição Federal: floresta é patrimônio nacional',mapaImg:'machado',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
