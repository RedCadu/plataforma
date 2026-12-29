/* Tema 91 · Oceanos (UFGD, para casa 61). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'ulisses',a:'Ulisses e o canto das sereias',b:'Mitologia grega, Odisseia',r:'O lucro rápido no mar seduz como o canto das sereias.',m:'No mito, o herói se amarra ao mastro para ouvir o canto sem perder o rumo.',p:'Introdução',c:'br',semDe:true},
 {o:'caymmi',a:'Dorival Caymmi',b:'Canções Praieiras',r:'O mesmo mar disputado pela indústria sustenta famílias inteiras.',m:'As canções mostram o pescador que vive do mar e conhece a sua força.',p:'Introdução',c:'la'},
 {o:'arvorelei',a:'Constituição Federal',b:'Zona Costeira',r:'O litoral já é tratado como patrimônio de todo o país.',m:'A Constituição faz da Zona Costeira um patrimônio nacional, de uso com respeito ao meio ambiente.',p:'Lado 1',c:'gr'},
 {o:'lutz',a:'José Lutzenberger',b:'Fim do Futuro?',r:'A pesca sem limite destrói o mar de que ela depende.',m:'O ambientalista critica o crescimento sem limite e alerta para a destruição da natureza.',p:'Lado 2, caminho A',c:'br'},
 {o:'bauman',a:'Zygmunt Bauman',b:'Vida para Consumo',r:'O que se compra e se joga fora termina na praia.',m:'O sociólogo descreve uma sociedade que compra depressa e descarta mais depressa ainda.',p:'Lado 2, caminho B',c:'cr'},
 {o:'bispo',a:'Nêgo Bispo',b:'A Terra Dá, a Terra Quer',r:'Quem vive do mar também sabe cuidar dele.',m:'O pensador quilombola defende o saber de povos que convivem com a natureza, sem tratá-la como mercadoria.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Lucro sem limite',d:'A rede industrial leva o camarão e mata os filhotes de peixe.',a:3,p:'Limite para pescar',e:[['Pede','limites de captura e fiscalização dos barcos industriais'],['Vantagem','o peixe se reproduz e não falta amanhã']]},
 B:{t:'Mar de descartáveis',d:'O copo usado por cinco minutos boia no mar por anos.',a:4,p:'Plástico fora da água',e:[['Pede','menos descartáveis e empresas responsáveis pelo recolhimento das embalagens'],['Vantagem','menos lixo chega às praias e aos animais']]},
 C:{t:'Pescador fora da conversa',d:'A obra do porto começa sem ouvir a vila de pescadores.',a:5,p:'Voz para a vila',e:[['Pede','a participação dos pescadores artesanais nas decisões sobre portos e pesca'],['Vantagem','o desenvolvimento respeita quem conhece o mar']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o país tenha avançado em acordos de proteção, a preservação dos oceanos perde espaço para a exploração econômica e para o lixo.'],
 ['v','De fato, uma garrafa largada na calçada de uma cidade sem praia desce pelo bueiro, passa pelo córrego e chega ao rio. Meses depois, um pescador puxa a rede e separa o plástico do peixe.'],
 ['a','O caminho da garrafa até a rede ilustra o estudo do oceanógrafo Alexander Turra, da Universidade de São Paulo, para quem o lixo no mar nasce em terra e é sintoma de um problema social.'],
 ['g','Assim, a limpeza da praia ajuda, mas o oceano só será protegido quando a coleta chegar à rua mais distante dele.']];
window.TEMA={
 titulo:'Oceanos',selos:['Tema para casa 61','UFGD'],fecho:true,arte:'Tartaruga presa em uma rede de pesca, que se solta a cada etapa',
 frase:'A <b>preservação</b> dos <b>oceanos</b> diante do <b>avanço</b> da <b>exploração econômica</b>',
 fim:'A tartaruga nada livre',ganhos:{leu:'O primeiro nó da rede se desfez',visto:'Mais um nó da rede se desfez'},
 videos:['metade','citou','isso','ademais'],
 textos:['O mar esfria o planeta e adoece','Um tratado para o alto-mar','A riqueza da Amazônia Azul'],
 numeros:[['69,3%','de 1.024 praias brasileiras analisadas estavam poluídas por microplásticos.','Environmental Research, no Climatempo, 15/10/2025',1],
  ['85%','dos estoques pesqueiros comerciais do Brasil estão sem informações atualizadas.','Oceana, na Agência Brasil, 26/11/2026',0],
  ['Até 190 mil','toneladas de lixo do Brasil vão parar no ambiente marinho por ano.','Academia Brasileira de Ciências, na Agência Brasil, 11/08/2025',1]],
 lenteFrase:'A <mark class="m1">preservação</mark> dos <mark class="m2">oceanos</mark> diante do <b>avanço</b> da <b>exploração econômica</b>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “preservação” pede o cuidado com o mar; “diante do avanço” pede o conflito com a economia.'],['Social','Quem é mais afetado?','Comunidades de pescadores artesanais, moradores do litoral e a vida marinha.'],['Emocional','Que valores estão em jogo?','Equilíbrio, responsabilidade e respeito pelas próximas gerações.']],
 lados:['O mar gera renda e já tem proteção na lei','A exploração avança mais rápido do que o cuidado'],
 lado1:'Constituição: litoral como patrimônio',mapaImg:'ulisses',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
