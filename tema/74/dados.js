/* Tema para casa 41 · disciplina e constância (EsPCEx). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'ulisses',a:'Ulisses e o canto das sereias',b:'Mitologia grega, Odisseia',r:'Amarrar-se ao mastro é resistir ao prazer do momento.',m:'O herói pede para ser preso ao mastro, ouve as sereias e não desvia o navio da rota.',p:'Introdução',c:'br',semDe:true},
 {o:'cora',a:'Cora Coralina',b:'Poemas dos Becos de Goiás e Estórias Mais',r:'Escreveu por décadas antes de publicar o primeiro livro.',m:'A poeta goiana escrevia desde jovem, trabalhou como doceira e só publicou o primeiro livro aos 75 anos.',p:'Introdução',c:'la'},
 {o:'escola',a:'Lei de Diretrizes e Bases',b:'Frequência mínima na escola',r:'Para passar de ano, não basta a nota. É preciso estar presente.',m:'A lei exige presença mínima nas aulas para a aprovação do aluno.',p:'Lado 1',c:'gr'},
 {o:'kehl',a:'Maria Rita Kehl',b:'O Tempo e o Cão',r:'Quem tem pressa de resultado não suporta o treino.',m:'A psicanalista analisa uma sociedade acelerada, sem paciência para a espera.',p:'Lado 2, caminho A',c:'br'},
 {o:'freire',a:'Paulo Freire',b:'Pedagogia da Autonomia',r:'A disciplina dura quando o jovem entende o motivo dela.',m:'O educador defende uma disciplina nascida do equilíbrio entre autoridade e liberdade.',p:'Lado 2, caminho B',c:'cr'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'Constância também se aprende em casa, com apoio e exemplo.',m:'O sociólogo mostra que disciplina e planejamento são aprendidos na família, e a desigualdade limita esse aprendizado.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Tudo para agora',d:'O violão comprado na empolgação vira cabide em duas semanas.',a:3,p:'Um passo por dia',e:[['Pede','que a meta grande seja dividida em tarefas pequenas e diárias'],['Vantagem','o resultado demora, mas se sustenta']]},
 B:{t:'Disciplina só com cobrança',d:'O aluno estuda vigiado e para quando a cobrança acaba.',a:4,p:'Regra com sentido',e:[['Pede','que a escola e a família expliquem o motivo das regras'],['Vantagem','o jovem se organiza sem precisar de vigia']]},
 C:{t:'Esforço sem apoio',d:'Sem mesa, silêncio nem exemplo, manter a rotina custa mais.',a:5,p:'Condição para persistir',e:[['Pede','que todo estudante tenha lugar, tempo e orientação para estudar'],['Vantagem','o esforço deixa de depender da sorte de nascer com apoio']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a tecnologia facilite o aprendizado, a sociedade marcada pelo imediatismo enfraquece a disciplina e a constância na formação do indivíduo.'],
 ['v','De fato, um jovem compra um violão, assiste a três vídeos e tenta tocar a música preferida. Na segunda semana, os dedos doem, o som sai abafado, e o instrumento vai para trás da porta.'],
 ['a','O violão abandonado contraria a lição de Graciliano Ramos, para quem o escritor deve trabalhar como as lavadeiras de Alagoas, capazes de molhar, torcer e bater o mesmo pano várias vezes, até sair limpo.'],
 ['g','Assim, a pressa entrega o prazer do começo e rouba a alegria maior, a de fazer bem depois de muito repetir.']];
window.TEMA={
 titulo:'Disciplina e constância',selos:['Tema para casa 41','EsPCEx'],fecho:true,arte:'Bloco de pedra bruta, que vira uma estátua a cada golpe de cinzel',
 frase:'O <b>valor</b> da <b>disciplina</b> e da <b>constância</b> na <b>formação do indivíduo</b> em uma sociedade marcada pelo <b>imediatismo</b>',
 fim:'A estátua ficou pronta',ganhos:{leu:'O primeiro golpe acertou a pedra',visto:'A estátua ganhou mais uma forma'},
 videos:['metade','citou','isso','ademais'],
 textos:['Esperar também se aprende','A garra vale mais que o talento','Nada é feito para durar'],
 numeros:[['9h13','por dia é o tempo médio que os brasileiros passam conectados. A média global é de 6h38.','Bain & Company, no portal Viva, 21/09/2025',1],
  ['60%','foi a taxa de desistência acumulada nos cursos presenciais de graduação.','Censo da Educação Superior 2025, na Agência Gov, 26/11/2026',0],
  ['7,9 milhões','de brasileiros de 14 a 29 anos não completaram o ensino médio.','IBGE, no portal Viva, 19/06/2026',1]],
 lenteFrase:'O <mark class="m1">valor</mark> da <b>disciplina</b> e da <b>constância</b> na formação do <mark class="m2">indivíduo</mark> em uma sociedade marcada pelo <b>imediatismo</b>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “valor” pede por que a disciplina importa na formação de alguém.'],['Social','Quem é mais afetado?','Jovens em formação, sobretudo quem estuda sem apoio.'],['Emocional','Que valores estão em jogo?','Perseverança, paciência e responsabilidade consigo mesmo.']],
 lados:['A disciplina forma caráter e leva a metas longas','A pressa e a falta de apoio interrompem o esforço'],
 lado1:'LDB: a presença também aprova',mapaImg:'ulisses',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
