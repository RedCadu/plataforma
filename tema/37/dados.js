/* Tema 37 (para casa) · povos originários. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'euclides',a:'Euclides da Cunha',b:'Os Sertões',r:'O indígena ainda é atacado no território que o Estado deveria proteger.',m:'A obra narra a destruição de Canudos por tropas do próprio Estado, em vez da proteção dos moradores.',p:'Introdução',c:'br'},
 {o:'itamar',a:'Itamar Vieira Junior',b:'Torto Arado',r:'Muitos povos cuidam da terra e ainda esperam pela demarcação.',m:'No romance, famílias vivem e trabalham na terra por gerações sem poder possuí-la.',p:'Introdução',c:'la'},
 {o:'cultura',a:'Constituição Federal',b:'Direitos culturais',r:'Proteger a cultura indígena já é uma obrigação do Estado.',m:'Manda o Estado proteger as manifestações das culturas populares, indígenas e afro-brasileiras.',p:'Lado 1',c:'gr'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A terra é protegida na lei e invadida na vida real.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho A',c:'br'},
 {o:'ausencias',a:'Boaventura de Sousa Santos',b:'Sociologia das Ausências',r:'A demora na demarcação trata um povo como se ele não existisse.',m:'O sociólogo mostra povos e saberes produzidos como inexistentes.',p:'Lado 2, caminho B',c:'cr'},
 {o:'euclides',a:'Euclides da Cunha',b:'Os Sertões',r:'Sem segurança jurídica, o Estado falha com quem deveria proteger.',m:'A obra mostra um Estado que extermina a comunidade a quem deveria proteger.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Invasões',d:'O garimpo e a madeira ilegal entram na terra já reconhecida.',a:3,p:'Território protegido',e:[['Agente','a Polícia Federal, com o Ibama'],['Ação','combater as invasões'],['Meio','operações contínuas contra o garimpo e a madeira ilegal'],['Finalidade','que os territórios fiquem seguros'],['Detalhamento','com a retirada dos invasores']]},
 B:{t:'Demarcação lenta',d:'Os processos se arrastam por anos, e a comunidade espera.',a:4,p:'Demarcação já',e:[['Agente','a União, por meio da Funai'],['Ação','acelerar as demarcações'],['Meio','prazos definidos e equipes técnicas'],['Finalidade','que a garantia da Constituição seja cumprida'],['Detalhamento','com transparência nos processos']]},
 C:{t:'Insegurança jurídica',d:'O marco temporal ameaça quem já foi expulso da própria terra.',a:5,p:'Direito garantido',e:[['Agente','o Congresso Nacional'],['Ação','rejeitar a tese do marco temporal'],['Meio','o respeito ao entendimento do Supremo Tribunal Federal'],['Finalidade','que a história de expulsões seja considerada'],['Detalhamento','com consulta aos povos indígenas']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a Constituição reconheça os direitos territoriais e culturais dos povos originários, as invasões impedem o cumprimento deles no Brasil.'],
 ['v','De fato, o garimpo abre uma cratera ao lado da aldeia, a água do rio escurece, e o peixe some. Com a malária trazida pelos invasores, a festa é adiada, porque os mais velhos estão doentes.'],
 ['a','A doença vinda com o garimpo é a denúncia de Davi Kopenawa, em “A Queda do Céu”, livro no qual o xamã yanomami descreve a fumaça do minério como uma epidemia para a floresta e para todos, até para os brancos.'],
 ['g','Assim, quem invade a terra leva junto a saúde, a festa e a memória, e o direito escrito não chega à margem do rio.']];
window.TEMA={
 titulo:'Povos originários',selos:['Tema para casa 37','ENEM'],arte:'Trançado de fibras em volta da terra, que se completa a cada etapa',
 frase:'A garantia dos <b>direitos territoriais</b> e <b>culturais</b> dos <b>povos originários</b> no Brasil',
 fim:'O trançado está completo',ganhos:{leu:'A primeira fibra foi trançada',visto:'Mais uma volta no trançado'},
 videos:['metade','citou','isso','ademais'],
 textos:['Terra garantida, mas invadida','Uma data ameaça o direito à terra'],
 numeros:[['897','das 1.443 terras e reivindicações indígenas do país tinham a regularização pendente.','Cimi, dados de 2025, no Correio da Manhã, 13/08/2026',1],
  ['582','delas ainda não tinham nenhuma providência para iniciar a demarcação.','Cimi, dados de 2025, no Correio da Manhã, 13/08/2026',0],
  ['210','casos de invasão, exploração ilegal e outros danos foram registrados em 2025.','Cimi, no Brasil de Fato, 13/08/2026',1],
  ['295','línguas indígenas foram registradas no Brasil em 2022. Em 2010, eram 274.','IBGE, Censo 2022, na Agência Gov, 24/10/2025',0]],
 lenteFrase:'A <mark class="m1">garantia</mark> dos <b>direitos territoriais e culturais</b> dos <mark class="m2">povos originários</mark> no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','“Garantia” pede formas de cumprir dois direitos: a terra e a cultura.'],['Social','Quem é mais afetado?','Os povos indígenas e, com eles, toda a sociedade.'],['Emocional','Que valores estão em jogo?','Respeito, ancestralidade e justiça.']],
 lados:['Os direitos indígenas existem e protegem a todos','Os direitos existem e não são cumpridos'],
 lado1:'Constituição: a cultura indígena protegida',mapaImg:'euclides',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
