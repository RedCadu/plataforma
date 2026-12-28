/* Tema 57 · Ecoturismo em MS (UEMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'viola',a:'Almir Sater',b:'A viola pantaneira',r:'A cultura regional virou cartão-postal e ainda atrai quem vem de fora.',m:'A música de Almir Sater levou o som e a paisagem do Pantanal para o país inteiro.',p:'Introdução',c:'br'},
 {o:'inocencia',a:'Visconde de Taunay',b:'Inocência',r:'O antigo “fim de mundo” virou destino procurado no mundo todo.',m:'O romance retrata o sertão de Sant’Ana do Paranaíba como paisagem isolada e distante.',p:'Introdução',c:'la'},
 {o:'arvorelei',a:'Lei das Unidades de Conservação',b:'SNUC',r:'A natureza protegida de MS também gera renda.',m:'A lei permite a visitação em unidades de conservação, como o Parque Nacional da Serra da Bodoquena.',p:'Lado 1',c:'gr'},
 {o:'jesse2',a:'Jessé Souza',b:'A Elite do Atraso',r:'As belezas de MS viram luxo de quem pode pagar.',m:'O sociólogo mostra como o Brasil naturaliza os privilégios de poucos.',p:'Lado 2, caminho A',c:'br'},
 {o:'darcy',a:'Darcy Ribeiro',b:'O Povo Brasileiro',r:'O turismo reduz povos indígenas a cenário, sem voz nem renda.',m:'O antropólogo revela uma formação nacional que tratou os povos originários como obstáculo ou mão de obra.',p:'Lado 2, caminho B',c:'cr'},
 {o:'bispo',a:'Nêgo Bispo',b:'A Terra Dá, a Terra Quer',r:'A lavoura turva os rios que sustentam o turismo.',m:'O pensador quilombola opõe quem esgota a terra a quem vive em troca com ela.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Natureza privatizada e cara',d:'Muita gente de MS nunca conheceu as belezas do próprio estado.',a:3,p:'A natureza ao alcance de todos',e:[['Pede','que as belezas do estado estejam acessíveis ao próprio sul-mato-grossense'],['Vantagem','o orgulho pela natureza deixa de ser privilégio']]},
 B:{t:'Povos tradicionais como cenário',d:'Eles aparecem na propaganda, mas raramente decidem ou lucram.',a:4,p:'Comunidades como protagonistas',e:[['Pede','que os povos tradicionais decidam e lucrem com o turismo em seus territórios'],['Vantagem','a cultura gera renda sem perder a identidade']]},
 C:{t:'Agro e turismo disputam a mesma água',d:'Lavouras sem manejo adequado turvam os rios cristalinos.',a:5,p:'As águas acima do lucro imediato',e:[['Pede','equilíbrio entre a produção agrícola e a proteção dos rios'],['Vantagem','as águas seguem cristalinas, e a renda do turismo se mantém']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o ecoturismo movimente a economia sul-mato-grossense, a renda nem sempre alcança as comunidades do estado.'],
 ['v','De fato, a cerâmica e a cultura dos povos indígenas atraem o visitante, mas é o comércio quem define o preço e fica com o lucro. Em Miranda, artesãos terena já receberam por uma peça um valor bem abaixo do pedido.'],
 ['a','O trabalho aproveitado sem retorno justo repete a história contada por Darcy Ribeiro, em “O Povo Brasileiro”, de um país erguido com a mão de obra indígena, desgastada até o limite em proveito do colonizador.'],
 ['g','Assim, o ecoturismo enriquece a loja e a pousada, enquanto a comunidade continua na foto e fora da conta.']];
window.TEMA={
 titulo:'Ecoturismo em MS',selos:['Tema da sala 12','UEMS'],fecho:true,arte:'Gruta com água clara e um barco, que se ilumina a cada etapa',
 frase:'Os <b>impactos</b> do <b>ecoturismo</b> para a <b>economia</b> e para as <b>comunidades</b> do estado sul-mato-grossense',
 fim:'A gruta está cuidada',ganhos:{leu:'A luz entrou na gruta',visto:'A água ficou mais clara'},
 videos:['metade','citou','isso','ademais'],
 textos:['Conhecer sem esgotar a natureza','Turismo com renda e respeito','Bonito: controle e preço alto','Turismo decidido pelas aldeias','A lavoura avança sobre a água'],
 numeros:[['31.213','pessoas trabalharam no turismo em MS em 2026.','Ministério do Turismo, no Correio do Estado, 28/11/2026',1],
  ['277 mil','lares de MS em que ninguém viajou em 2025 apontaram a falta de dinheiro como principal motivo.','IBGE, no Correio do Estado, 10/12/2026',0],
  ['R$ 1.900','é o preço do passeio mais caro de Bonito em um levantamento. O mais barato custa R$ 100.','Correio do Estado, 13/12/2026',1],
  ['R$ 218,4 milhões','foi o gasto somado das viagens pessoais de brasileiros com destino a MS em 2025.','IBGE, em A Crítica, 10/12/2026',0]],
 lenteFrase:'Os <mark class="m1">impactos</mark> do <b>ecoturismo</b> para a <b>economia</b> e para as <mark class="m2">comunidades</mark> do estado sul-mato-grossense',
 lentes:[['Cognitivo','O que a frase pede?','“Impactos” pede consequências em dois lugares: na economia e nas comunidades.'],['Social','Quem é mais afetado?','Povos indígenas, quilombolas, ribeirinhos e moradores das cidades turísticas.'],['Emocional','Que valores estão em jogo?','Orgulho da natureza, justiça na divisão da riqueza e respeito aos povos tradicionais.']],
 lados:['O ecoturismo gera renda e conservação','A riqueza do ecoturismo não chega a todos'],
 lado1:'SNUC: natureza protegida que gera renda',mapaImg:'viola',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
