/* Tema para casa 32 · biotecnologia e ética. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'frankenstein',a:'Mary Shelley',b:'Frankenstein',r:'A edição genética avança mais rápido do que as regras.',m:'Victor cria uma vida em laboratório sem pensar nas consequências.',p:'Introdução',c:'br'},
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'Hoje a ciência promete curar, mas também pode excluir.',m:'No romance, os bebês são produzidos com características escolhidas: a vida já nasce programada.',p:'Introdução',c:'la'},
 {o:'sus',a:'Constituição Federal',b:'Direito à saúde',r:'A terapia capaz de curar precisa chegar a todos.',m:'A Constituição garante a saúde como direito de todos, o que inclui o acesso às novas terapias.',p:'Lado 1',c:'gr'},
 {o:'frankenstein',a:'Mary Shelley',b:'Frankenstein',r:'Quem vende a técnica só a poucos foge da própria responsabilidade.',m:'O criador abandona a criatura e se recusa a responder por ela.',p:'Lado 2, caminho A',c:'br'},
 {o:'sul',a:'Boaventura de Sousa Santos',b:'Epistemologias do Sul',r:'Mudar a natureza sem ouvir quem vive dela multiplica os riscos.',m:'O sociólogo critica o progresso que ignora outros saberes e destrói modos de vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'O bebê escolhido em catálogo vira produto, e não pessoa.',m:'O romance mostra pessoas fabricadas em laboratório, já com o destino definido.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Eugenia moderna',d:'Só os ricos pagariam por melhorias genéticas nos filhos.',a:3,p:'Acesso para todos',e:[['Agente','o Ministério da Saúde'],['Ação','incorporar terapias genéticas ao SUS'],['Meio','avaliação técnica e compra centralizada'],['Finalidade','que a cura não seja privilégio'],['Detalhamento','com prioridade às doenças raras']]},
 B:{t:'Efeitos imprevisíveis',d:'Alterar um ser vivo pode desequilibrar um ecossistema inteiro.',a:4,p:'Pesquisa com cuidado',e:[['Agente','os comitês de ética'],['Ação','fortalecer a avaliação das pesquisas'],['Meio','regras claras para testes e liberação'],['Finalidade','que os riscos sejam previstos'],['Detalhamento','com acompanhamento de longo prazo']]},
 C:{t:'Corpo como mercadoria',d:'A vida vira produto, com preço e características à escolha.',a:5,p:'Vida não se vende',e:[['Agente','o Congresso Nacional'],['Ação','regulamentar o uso comercial da biotecnologia'],['Meio','lei que proíba a venda de melhorias genéticas'],['Finalidade','que o corpo não vire mercadoria'],['Detalhamento','com fiscalização da Anvisa']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o avanço biotecnológico possa salvar vidas, a falta de princípios éticos abre espaço para a seleção de pessoas na sociedade contemporânea.'],
 ['v','De fato, enquanto casais ricos sonham em escolher a cor dos olhos e o talento esportivo do futuro bebê, uma criança com doença rara espera na fila por um tratamento já existente.'],
 ['a','O filho escolhido em catálogo é um dos dilemas levantados pela geneticista Mayana Zatz, em “GenÉtica”, livro sobre escolhas desconhecidas por nossos avós e sobre os limites do uso da informação genética.'],
 ['g','Assim, sem regras justas, a ciência capaz de curar passa a separar, e o preço decide quem nasce com vantagem.']];
window.TEMA={
 titulo:'Biotecnologia e ética',selos:['Tema para casa 32','ENEM'],arte:'Hélice de DNA com degraus faltando, que se completa a cada etapa',
 frase:'Caminhos para alinhar o <b>avanço biotecnológico</b> aos <b>princípios éticos</b> na sociedade contemporânea',
 fim:'Ciência e ética se encaixaram',ganhos:{leu:'O primeiro encaixe entrou na hélice',visto:'A hélice ganhou mais um encaixe'},
 videos:['metade','citou','isso','ademais'],
 textos:['O genoma não pode discriminar','Editar o DNA cura, mas quem paga?','Entre a cura e o bebê à venda'],
 numeros:[['R$ 7 milhões','é o custo médio da dose única do Zolgensma, terapia gênica para bebês com atrofia muscular espinhal, oferecida pelo SUS desde 2025.','Agência Gov, 16/05/2025',1],
  ['13 milhões','de pessoas, pelo menos, têm alguma doença rara no Brasil, segundo estimativa do Ministério da Saúde.','Agência Brasil, 26/02/2026',0],
  ['6 meses','é o novo prazo esperado para o diagnóstico de doenças raras no SUS, com o exame genético. A espera era de sete anos.','Agência Brasil, 26/02/2026',1]],
 lenteFrase:'Caminhos para <mark class="m1">alinhar</mark> o <b>avanço biotecnológico</b> aos <b>princípios éticos</b> na <mark class="m2">sociedade contemporânea</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Alinhar” pede o avanço da ciência e o limite ético juntos, sem escolher um só.'],['Social','Quem é mais afetado?','Pacientes, populações pobres e futuras gerações.'],['Emocional','Que valores estão em jogo?','Vida, justiça e responsabilidade.']],
 lados:['A biotecnologia salva vidas','A ciência sem limite traz riscos éticos'],
 lado1:'Constituição: a cura é direito de todos',mapaImg:'frankenstein',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
