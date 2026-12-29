/* Tema para casa 33 · sustentabilidade e economia. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'euclides',a:'Euclides da Cunha',b:'Os Sertões',r:'A natureza, antes vista como obstáculo, hoje é riqueza.',m:'O escritor descreve o sertão como uma terra dura, a ser vencida pelo homem.',p:'Introdução',c:'br'},
 {o:'itamar',a:'Itamar Vieira Junior',b:'Torto Arado',r:'Quem vive da terra há gerações sabe como preservá-la.',m:'No romance, a terra é cuidada por famílias que vivem dela há gerações.',p:'Introdução',c:'la'},
 {o:'arvorelei',a:'Constituição Federal',b:'Defesa do meio ambiente',r:'A lei já une as duas metas: crescer e preservar.',m:'A Constituição põe a defesa do meio ambiente entre os princípios da economia.',p:'Lado 1',c:'gr'},
 {o:'krenak',a:'Ailton Krenak',b:'Ideias para Adiar o Fim do Mundo',r:'A mata derrubada dá lucro a quem só vê nela um recurso.',m:'O pensador critica a sustentabilidade que mantém o consumo e só troca a embalagem.',p:'Lado 2, caminho A',c:'br'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'O dinheiro chega à grande empresa, e não à cooperativa da floresta.',m:'O geógrafo mostra uma globalização que concentra riqueza e explora territórios.',p:'Lado 2, caminho B',c:'cr'},
 {o:'harvey',a:'David Harvey',b:'O Enigma do Capital',r:'A empresa usa a natureza, bem comum, como simples propaganda.',m:'O geógrafo mostra um capital que cresce ao tomar o que era comum.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Desmatamento lucrativo',d:'Derrubar a mata ainda parece mais rentável do que mantê-la em pé.',a:3,p:'Floresta que rende',e:[['Agente','o governo federal'],['Ação','fortalecer a bioeconomia'],['Meio','linhas de crédito para produtos da floresta'],['Finalidade','que manter a mata seja mais lucrativo'],['Detalhamento','com apoio às comunidades tradicionais']]},
 B:{t:'Pouco crédito verde',d:'Falta financiamento para quem quer abrir um negócio sustentável.',a:4,p:'Crédito verde',e:[['Agente','o BNDES'],['Ação','ampliar o financiamento sustentável'],['Meio','juros menores para negócios de baixo carbono'],['Finalidade','que a transição seja viável'],['Detalhamento','com metas de impacto ambiental']]},
 C:{t:'Maquiagem verde',d:'A empresa muda a embalagem e continua a poluir.',a:5,p:'Verde de verdade',e:[['Agente','a CVM (Comissão de Valores Mobiliários) e os órgãos ambientais'],['Ação','fiscalizar a maquiagem verde'],['Meio','auditoria dos relatórios ambientais das empresas (ESG)'],['Finalidade','que a sustentabilidade seja real'],['Detalhamento','com punição a informações falsas']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a sustentabilidade possa ser um vetor do desenvolvimento econômico brasileiro, a maquiagem verde ainda trava o caminho.'],
 ['v','De fato, uma empresa troca o plástico por papel reciclado, estampa uma folha no rótulo e anuncia respeito à floresta. O óleo usado no produto vem de uma área desmatada no mesmo ano.'],
 ['a','A folha no rótulo é um exemplo do mito da sustentabilidade denunciado por Ailton Krenak, em “Ideias para Adiar o Fim do Mundo”, pois serve para justificar a exploração da natureza, e não para interrompê-la.'],
 ['g','Assim, o consumidor paga pela embalagem, e o país perde a riqueza guardada na mata em pé.']];
window.TEMA={
 titulo:'Sustentabilidade e economia',selos:['Tema para casa 33','ENEM'],arte:'Engrenagem com dentes faltando, que ganha uma folha no lugar de cada dente a cada etapa',
 frase:'A <b>sustentabilidade</b> como vetor estratégico para o <b>desenvolvimento econômico</b> brasileiro',
 fim:'A engrenagem gira com a floresta',ganhos:{leu:'A primeira folha entrou na engrenagem',visto:'Mais uma folha na engrenagem'},
 videos:['metade','citou','isso','ademais'],
 textos:['Energia limpa atrai investimento','A floresta em pé gera renda','Do lixo de volta à produção'],
 numeros:[['99%','da vegetação nativa perdida no Brasil em 2025 foi derrubada por pressão da agropecuária.','MapBiomas, na Agência Brasil, 27/05/2026',1],
  ['2.698','hectares foram desmatados por dia no Brasil em 2025, em média.','MapBiomas, maio de 2026',0],
  ['85%','das promessas ambientais analisadas em produtos vendidos no Brasil são enganosas.','Market Analysis e Instituto Akatu, no Canaltech, 23/04/2025',1],
  ['1,9 milhão','de empregos, no máximo, podem surgir no Brasil até 2035 com as energias renováveis. A estimativa mínima é de 1,2 milhão.','FGV, na Band, 13/11/2025',0]],
 lenteFrase:'A <b>sustentabilidade</b> como <mark class="m1">vetor estratégico</mark> para o <mark class="m2">desenvolvimento econômico brasileiro</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Vetor estratégico” pede a sustentabilidade como motor da economia, e não como freio.'],['Social','Quem é mais afetado?','Comunidades da floresta, trabalhadores e exportadores.'],['Emocional','Que valores estão em jogo?','Futuro, responsabilidade e prosperidade.']],
 lados:['A sustentabilidade gera riqueza','O lucro imediato trava esse caminho'],
 lado1:'Constituição: crescer com a natureza',mapaImg:'euclides',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
