/* Tema 46 · Agricultura familiar (ENEM). Resumo do mapa mental e dos textos motivadores do tema 22, já aprovados pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'itamar',a:'Itamar Vieira Junior',b:'Torto Arado',r:'O pequeno produtor alimenta o país com pouca terra e pouco crédito.',m:'No romance, famílias trabalham a terra por gerações sem poder possuí-la.',p:'Introdução',c:'br'},
 {o:'graciliano',a:'Graciliano Ramos',b:'Vidas Secas',r:'Sem apoio, o pobre ainda é expulso do campo.',m:'Fabiano e a família vagam pelo sertão em busca de trabalho e comida.',p:'Introdução',c:'la'},
 {o:'prato',a:'Programa Nacional de Alimentação Escolar',b:'Merenda escolar',r:'A merenda leva a colheita do pequeno produtor ao prato do aluno.',m:'A lei reserva parte da verba da merenda à agricultura familiar e garante mercado ao pequeno produtor.',p:'Lado 1',c:'gr'},
 {o:'faoro',a:'Raymundo Faoro',b:'Os Donos do Poder',r:'O crédito público chega primeiro a quem já está perto do poder.',m:'O jurista mostra como o Estado brasileiro historicamente favorece uma elite próxima do poder.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A assistência técnica está na lei e não chega à roça.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'A terra serve à exportação antes de servir ao prato do brasileiro.',m:'O geógrafo critica um modelo que privilegia a exportação e esquece as necessidades locais.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Crédito concentrado',d:'Quem tem garantia recebe, e o pequeno produtor fica de fora.',a:3,p:'Crédito para quem precisa',e:[['Agente','o Ministério do Desenvolvimento Agrário'],['Ação','reservar parte do Pronaf aos menores produtores'],['Meio','linhas com juros mais baixos e menos exigência de garantias'],['Finalidade','que o crédito chegue a quem mais precisa'],['Detalhamento','com atendimento móvel nas áreas rurais distantes']]},
 B:{t:'Sem assistência técnica',d:'Falta orientação para produzir mais e melhor.',a:4,p:'Técnico no campo',e:[['Agente','o Ministério do Desenvolvimento Agrário, em parceria com a Embrapa'],['Ação','ampliar a assistência técnica e a extensão rural'],['Meio','a contratação de técnicos para os pequenos produtores'],['Finalidade','que a produção cresça de forma sustentável'],['Detalhamento','com visitas regulares às propriedades']]},
 C:{t:'Terra desigual',d:'Os pequenos produzem muito em pouca terra.',a:5,p:'Terra para produzir',e:[['Agente','o Incra'],['Ação','acelerar a regularização fundiária dos agricultores familiares'],['Meio','a titulação das terras ocupadas e produtivas'],['Finalidade','que o pequeno produtor tenha segurança para investir'],['Detalhamento','com prioridade às mulheres e aos jovens do campo']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora existam programas de apoio, o crédito ainda não alcança boa parte dos agricultores familiares do Brasil.'],
 ['v','De fato, um produtor de mandioca viaja até a cidade, entrega os documentos e ouve o pedido de uma garantia superior ao valor do sítio. Sem o empréstimo, planta metade da área.'],
 ['a','A porta fechada no banco reflete a formação do Estado brasileiro descrita por Raymundo Faoro, em “Os Donos do Poder”, no qual os benefícios públicos favorecem quem já está perto do poder.'],
 ['g','Assim, a ajuda para no caminho, a lavoura diminui, e a falta aparece no prato de quem compra na feira.']];
window.TEMA={
 titulo:'Agricultura familiar',selos:['Tema da sala 22','ENEM'],arte:'Horta com uma casa, em que nasce uma fileira a cada etapa',
 frase:'Caminhos para ampliar o <b>apoio</b> aos <b>agricultores familiares</b> na garantia da <b>segurança alimentar</b> no Brasil',
 fim:'A colheita está pronta',ganhos:{leu:'A primeira fileira brotou',visto:'Mais uma fileira cresceu'},
 videos:['metade','citou','isso','ademais'],
 textos:['Quem é o agricultor familiar','O maior crédito da história','Muita produção em pouca terra','O crédito para na burocracia','Comer bem é direito de todos'],
 numeros:[['17%','dos agricultores familiares acessaram o crédito do Pronaf entre julho de 2025 e junho de 2026.','CPI/PUC-Rio, 15/12/2026',1],
  ['31,3%','dos domicílios rurais tinham algum grau de insegurança alimentar em 2024. Nas cidades, eram 23,2%.','IBGE, na Agência Gov, 10/10/2025',0],
  ['23%','da área agrícola do país estava com a agricultura familiar em 2017.','IBGE, Censo Agropecuário 2017',1],
  ['45%','da verba federal da merenda, no mínimo, deve ir para a compra de alimentos da agricultura familiar.','Agência Gov, 28/10/2026',0]],
 lenteFrase:'<mark class="m1">Caminhos</mark> para ampliar o <b>apoio</b> aos <mark class="m2">agricultores familiares</mark> na garantia da <b>segurança alimentar</b> no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','Caminhos para ampliar o apoio a quem produz o alimento do brasileiro.'],['Social','Quem é mais afetado?','Pequenos agricultores, assentados, quilombolas e indígenas.'],['Emocional','Que valores estão em jogo?','Segurança alimentar, trabalho e dignidade no campo.']],
 lados:['O Brasil já apoia a agricultura familiar','O apoio não chega a quem mais precisa'],
 lado1:'Merenda escolar: mercado para o pequeno',mapaImg:'itamar',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
