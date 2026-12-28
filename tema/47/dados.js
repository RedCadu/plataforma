/* Tema 47 · População de rua (ENEM). Resumo do mapa mental e dos textos motivadores do tema 25, já aprovados pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'Para muitos, nem o quarto de despejo existe. Resta a calçada.',m:'A autora chama a favela de quarto de despejo da cidade.',p:'Introdução',c:'br'},
 {o:'amado',a:'Jorge Amado',b:'Capitães da Areia',r:'A rua ainda é o lugar de quem a sociedade abandonou.',m:'No romance, meninos abandonados vivem em um trapiche em Salvador, longe de qualquer proteção.',p:'Introdução',c:'la'},
 {o:'constituicao',a:'Constituição Federal',b:'Direitos sociais',r:'Moradia, saúde e assistência são o caminho para sair da rua.',m:'A Constituição lista moradia, saúde e assistência entre os direitos sociais.',p:'Lado 1',c:'gr'},
 {o:'chimamanda',a:'Chimamanda Ngozi Adichie',b:'O Perigo de uma História Única',r:'Quem vive na rua é reduzido a um estereótipo e deixa de ser visto.',m:'A escritora mostra como a história única reduz pessoas a estereótipos.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A moradia está na lei, mas à rua só chega o abrigo provisório.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'Sem endereço e sem documento, a cidadania fica mutilada.',m:'O geógrafo mostra a cidadania mutilada de quem vive à margem dos serviços públicos.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Invisíveis para a cidade',d:'A sociedade desvia o olhar e trata a miséria como natural.',a:3,p:'Ver para cuidar',e:[['Agente','as prefeituras'],['Ação','realizar censos locais da população de rua'],['Meio','contagens periódicas com apoio de universidades'],['Finalidade','que o poder público conheça quem precisa de ajuda'],['Detalhamento','com escuta das próprias pessoas em situação de rua']]},
 B:{t:'Abrigo que não resolve',d:'O acolhimento é provisório, sem saída definitiva.',a:4,p:'Casa primeiro',e:[['Agente','o Ministério do Desenvolvimento Social, em parceria com os municípios'],['Ação','ampliar os programas de moradia permanente'],['Meio','aluguel social e unidades habitacionais'],['Finalidade','que o abrigo provisório vire porta de saída'],['Detalhamento','com acompanhamento de saúde e de trabalho']]},
 C:{t:'Sem documento, sem direito',d:'A falta de endereço e de documentos barra o acesso a serviços.',a:5,p:'Cidadão com documento',e:[['Agente','os Centros Pop'],['Ação','organizar mutirões de documentação'],['Meio','parcerias com cartórios e com a Defensoria Pública'],['Finalidade','que a falta de papel não impeça o acesso a direitos'],['Detalhamento','com o endereço do serviço usado como referência']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a Constituição garanta direitos sociais a todos, a cidadania ainda não alcança a população em situação de rua no Brasil.'],
 ['v','De fato, um homem dorme na porta de uma loja, é acordado antes da abertura e caminha até a próxima marquise. No posto de atendimento, sem documento, não consegue nem o cadastro.'],
 ['a','A expulsão de porta em porta prolonga a denúncia de Carolina Maria de Jesus, em “Quarto de Despejo”, na qual a cidade cuida da sala de visita e esconde os pobres em um cômodo nos fundos.'],
 ['g','Assim, longe dos olhos e fora do cadastro, a pessoa perde primeiro o endereço e, depois, os direitos.']];
window.TEMA={
 titulo:'População em situação de rua',selos:['Tema da sala 25','ENEM'],arte:'Banco de praça que vira casa, uma parte a cada etapa',
 frase:'Estratégias para garantir a <b>cidadania</b> da <b>população em situação de rua</b> no Brasil',
 fim:'O banco virou casa',ganhos:{leu:'A primeira parede subiu',visto:'Mais uma parte da casa'},
 videos:['metade','citou','isso','ademais'],
 textos:['Quem é a população de rua','Um recorde que pode ser maior','A rua cresceu ano após ano','Só a emergência não resolve','A cidade não pode expulsar'],
 numeros:[['7 em cada 10','pessoas em situação de rua no país são negras.','UFMG, com dados do CadÚnico, 13/01/2026',1,'pessoa',7],
  ['81%','das pessoas em situação de rua sobreviviam com até R$ 109 por mês em março de 2025.','UFMG, na Folha de Pernambuco, 18/04/2025',0],
  ['150 mil','episódios de violência contra a população em situação de rua foram registrados de 2014 a 2023.','UFMG, na Agência Brasil, 02/06/2026',1],
  ['52%','das pessoas em situação de rua não terminaram o ensino fundamental ou não têm instrução.','UFMG, na Folha de Pernambuco, 18/04/2025',0]],
 lenteFrase:'<mark class="m1">Estratégias</mark> para garantir a <b>cidadania</b> da <mark class="m2">população em situação de rua</mark> no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','Estratégias para devolver a cidadania a quem vive na rua.'],['Social','Quem é mais afetado?','Pessoas em situação de rua, sobretudo nas grandes cidades.'],['Emocional','Que valores estão em jogo?','Dignidade, pertencimento e direitos.']],
 lados:['O Brasil já reconhece a população de rua','A cidadania ainda não chega à calçada'],
 lado1:'Constituição: direitos sociais para todos',mapaImg:'carolina',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
