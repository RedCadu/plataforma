/* Tema 18 · Divulgação científica (tema para casa). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'euclides',a:'Euclides da Cunha',b:'Os Sertões',r:'Na crise, a falta de informação ainda pode ser fatal.',m:'A obra mostra como boatos e preconceitos sobre Canudos ajudaram a justificar um massacre.',p:'Introdução',c:'br'},
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'Hoje o conhecimento existe, mas não chega a todos.',m:'No romance, os livros são queimados, e a sociedade distraída fica indefesa.',p:'Introdução',c:'la'},
 {o:'jornal',a:'Constituição Federal',b:'Acesso à informação',r:'Informar sobre a crise em linguagem clara é cumprir um direito.',m:'A Constituição garante a todos o acesso à informação.',p:'Lado 1',c:'gr'},
 {o:'pariser',a:'Eli Pariser',b:'O Filtro Invisível',r:'Escrita só para especialistas, a ciência não sai da própria bolha.',m:'O ativista mostra que o algoritmo isola cada grupo na própria verdade.',p:'Lado 2, caminho A',c:'br'},
 {o:'euclides',a:'Euclides da Cunha',b:'Os Sertões',r:'O medo ainda corre mais que o fato, como nos boatos sobre Canudos.',m:'A obra mostra como o desconhecimento alimentou a guerra contra o arraial.',p:'Lado 2, caminho B',c:'cr'},
 {o:'carr',a:'Nicholas Carr',b:'A Geração Superficial',r:'Sem alguém que explique, o leitor apressado desiste da ciência.',m:'O escritor mostra que a leitura rápida dificulta entender temas complexos.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Linguagem difícil',d:'A nota técnica cheia de siglas afasta quem mais precisa dela.',a:3,p:'Ciência que se entende',e:[['Agente','as universidades'],['Ação','incentivar a divulgação em linguagem acessível'],['Meio','programas de comunicação científica'],['Finalidade','que o público compreenda a ciência'],['Detalhamento','com bolsas para divulgadores']]},
 B:{t:'Algoritmo do medo',d:'O vídeo alarmista corre mais que a explicação do cientista.',a:4,p:'Verdade com alcance',e:[['Agente','as plataformas digitais'],['Ação','priorizar o conteúdo científico confiável'],['Meio','selos de fonte verificada'],['Finalidade','que o fato vença o boato'],['Detalhamento','em parceria com instituições de pesquisa']]},
 C:{t:'Ciência isolada',d:'A descoberta fica no congresso e não chega à praça.',a:5,p:'Ciência na rua',e:[['Agente','as agências de fomento'],['Ação','financiar a extensão universitária'],['Meio','feiras, podcasts e ações nas escolas'],['Finalidade','que a ciência saia dos muros'],['Detalhamento','com metas de público atendido']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a pesquisa produza respostas, a divulgação científica ainda não alcança boa parte da sociedade no enfrentamento de crises.'],
 ['v','De fato, na seca, um boletim técnico alerta para a umidade crítica e o material particulado no ar. A avó lê, não entende e deixa o neto com asma jogar bola sob a fumaça da queimada.'],
 ['a','O alerta sem tradução mostra a importância do trabalho de José Reis, cientista e jornalista, pioneiro da divulgação científica no Brasil, dedicado a explicar a ciência para quem não era especialista.'],
 ['g','Assim, o conhecimento capaz de proteger o menino existia, mas parou na linguagem, e a crise chegou primeiro.']];
window.TEMA={
 titulo:'Divulgação científica',selos:['Tema para casa 18','Vestibular'],arte:'Farol apagado no meio da tempestade, que acende uma parte da luz a cada etapa',
 frase:'A <b>importância</b> da <b>divulgação científica</b> para o <b>enfrentamento de crises</b>',
 fim:'O farol ilumina a tempestade',ganhos:{leu:'A primeira luz do farol acendeu',visto:'A luz do farol foi mais longe'},
 videos:['metade','citou','isso','ademais'],
 textos:['Sem ciência, vence o charlatão','O cientista que falou a milhões'],
 numeros:[['17,9%','dos brasileiros souberam dizer o nome de uma instituição de pesquisa científica em 2023.','Revista Pesquisa Fapesp, junho de 2024',1],
  ['2.505','alertas de risco ligado a chuvas e deslizamentos foram emitidos pelo Cemaden no Brasil em 2025.','Jornal de Brasília, 26/02/2026',0],
  ['9,9%','dos brasileiros ouvidos em pesquisa afirmam que não se vacinam.','Instituto Idea e Unifesp, na Rádio Senado, 02/06/2026',1]],
 lenteFrase:'A <mark class="m1">importância</mark> da <b>divulgação científica</b> para o <mark class="m2">enfrentamento de crises</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Importância” pede mostrar como a ciência bem explicada ajuda a vencer uma crise.'],['Social','Quem é mais afetado?','A população exposta ao negacionismo e sem acesso à informação confiável.'],['Emocional','Que valores estão em jogo?','Confiança, verdade e cidadania.']],
 lados:['Explicar a ciência ajuda a enfrentar crises','A ciência ainda não chega a todo o público'],
 lado1:'Constituição: a informação é direito de todos',mapaImg:'euclides',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
