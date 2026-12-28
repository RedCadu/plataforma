/* Tema para casa 7 · Fenômeno Kidult. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'graciliano',a:'Graciliano Ramos',b:'Vidas Secas',r:'Quem não pôde ser criança tenta recuperar a infância depois de adulto.',m:'No romance, os filhos de Fabiano crescem na seca, sem tempo de ser crianças.',p:'Introdução',c:'br'},
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'O excesso de conforto também impede o adulto de crescer.',m:'Os adultos vivem distraídos por prazeres infantis e não amadurecem.',p:'Introdução',c:'la'},
 {o:'rede',a:'Constituição Federal',b:'Direito ao lazer',r:'Brincar também é descanso, e descanso é direito.',m:'A Constituição inclui o lazer entre os direitos sociais e, assim, trata o tempo livre como necessidade.',p:'Lado 1',c:'gr'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'Cobrado por resultados, o adulto se esconde na infância.',m:'O pensador critica o consumismo e a vida reduzida à utilidade.',p:'Lado 2, caminho A',c:'br'},
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'Distrair-se da frustração não resolve a frustração.',m:'O romance mostra uma sociedade mantida no conforto para não pensar nem sofrer.',p:'Lado 2, caminho B',c:'cr'},
 {o:'chaui',a:'Marilena Chauí',b:'Convite à Filosofia',r:'O adulto compra a infância sem notar quem lucra com a saudade.',m:'A filósofa explica a alienação, em que a consciência não reconhece as condições que a produziram.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Fuga do futuro',d:'O desenho da infância vira esconderijo diante das incertezas.',a:3,p:'Cuidar do presente',e:[['Agente','o SUS'],['Ação','ampliar o atendimento psicológico'],['Meio','grupos terapêuticos nas unidades básicas'],['Finalidade','que o passado deixe de ser esconderijo'],['Detalhamento','com atendimento em horário noturno para quem trabalha']]},
 B:{t:'Responsabilidade adiada',d:'O adulto evita lidar com a frustração e com o luto.',a:4,p:'Amadurecer junto',e:[['Agente','as empresas'],['Ação','criar espaços de escuta'],['Meio','programas de saúde emocional'],['Finalidade','que frustrações e lutos sejam acolhidos'],['Detalhamento','com psicólogos disponíveis aos funcionários']]},
 C:{t:'Consumo da infância',d:'O mercado vende a eterna juventude em caixas de colecionador.',a:5,p:'Lazer sem consumo',e:[['Agente','as prefeituras'],['Ação','oferecer opções gratuitas de lazer'],['Meio','parques, oficinas e eventos culturais'],['Finalidade','que o descanso não dependa de comprar'],['Detalhamento','com programação para adultos']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora brincar alivie a rotina, a infantilização de adultos também funciona como refúgio emocional diante das responsabilidades.'],
 ['v','De fato, um homem de trinta e cinco anos adia a conversa sobre as contas, fecha a porta do quarto e passa o domingo entre bonecos e desenhos da infância. Na segunda, compra mais um item da coleção, e a dívida continua na gaveta.'],
 ['a','A porta fechada para as contas ilustra a reflexão de Maria Rita Kehl, no ensaio “A Juventude como Sintoma da Cultura”, sobre o apagamento da diferença entre as gerações, pois, onde todos querem ser jovens, falta quem assuma o lugar do adulto.'],
 ['g','Assim, a brincadeira deixa de ser descanso e vira esconderijo, com a maturidade à espera do lado de fora.']];
window.TEMA={
 titulo:'Fenômeno Kidult',selos:['Tema para casa 7','Vestibular'],arte:'Relógio feito de blocos de montar, que ganha peças a cada etapa',
 frase:'A <b>infantilização</b> de <b>adultos</b> (<b>fenômeno Kidult</b>)',
 fim:'Há tempo de brincar e de crescer',ganhos:{leu:'O primeiro bloco do relógio se encaixou',visto:'Mais um bloco entrou no relógio'},
 videos:['metade','citou','isso','ademais'],
 textos:['Brinquedo também é para adulto','Gosto de brincar, medo de crescer'],
 numeros:[['17%','do mercado brasileiro de brinquedos já vem do público kidult, com alta de 92% no ano.','Circana, na Central do Varejo, 28/09/2026',1],
  ['52%','das compras do público kidult no Brasil são de itens colecionáveis.','Circana, na Central do Varejo, 28/09/2026',0],
  ['Mais de 166 mil','afastamentos do trabalho por ansiedade foram registrados no Brasil em 2025.','INSS, na Folha de Pernambuco, 23/05/2026',1]],
 lenteFrase:'A <mark class="m1">infantilização</mark> de <mark class="m2">adultos</mark> (<b>fenômeno Kidult</b>)',
 lentes:[['Cognitivo','O que a frase pede?','“Infantilização” pede a diferença entre o lazer nostálgico e a fuga da vida adulta.'],['Social','Quem é mais afetado?','Adultos jovens, sob pressão por desempenho e com emprego instável.'],['Emocional','Que valores estão em jogo?','Descanso, nostalgia e maturidade.']],
 lados:['Brincar é um lazer saudável para o adulto','Brincar pode virar fuga da vida adulta'],
 lado1:'Constituição Federal: o lazer é um direito',mapaImg:'graciliano',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
