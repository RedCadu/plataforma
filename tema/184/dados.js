/* Tema para casa 87 · Consumo sustentável (ENEM). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'ilha',a:'Jorge Furtado',b:'Ilha das Flores',r:'A comida jogada fora por uns é disputada por outros.',m:'O curta segue um tomate da plantação até o lixão, onde pessoas buscam comida depois dos porcos.',p:'Introdução',c:'br'},
 {o:'bauman',a:'Zygmunt Bauman',b:'Vida para Consumo',r:'Comprar virou jeito de ser aceito, mesmo sem precisar.',m:'O sociólogo descreve uma sociedade em que o valor de cada um passa pelo que ele consome.',p:'Introdução',c:'la'},
 {o:'arvorelei',a:'Constituição Federal',b:'Direito ao meio ambiente',r:'Consumir sem destruir é dever do governo e de cada cidadão.',m:'A Constituição garante o meio ambiente equilibrado e manda todos cuidarem dele para as próximas gerações.',p:'Lado 1',c:'gr'},
 {o:'lutz',a:'José Lutzenberger',b:'Fim do Futuro?',r:'Cada produto trocado cedo demais cobra um pedaço da natureza.',m:'O ecologista critica uma economia que cresce sem parar em um planeta que tem limite.',p:'Lado 2, caminho A',c:'br'},
 {o:'josue',a:'Josué de Castro',b:'Geografia da Fome',r:'Há comida no lixo do mercado e prato vazio no mesmo bairro.',m:'O médico e geógrafo mostra que a fome nasce da desigualdade, e não da falta de natureza.',p:'Lado 2, caminho B',c:'cr'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'O produto verde chega ao bairro rico, e a coleta não chega ao pobre.',m:'O geógrafo mostra que o Brasil formou consumidores antes de formar cidadãos.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Trocar em vez de consertar',d:'O conserto custa quase o preço de um aparelho novo.',a:3,p:'Consertar antes de trocar',e:[['Agente','o Congresso Nacional'],['Ação','obrigar os fabricantes a garantir peças e conserto a preço justo'],['Meio','a criação de uma lei do direito ao reparo'],['Finalidade','que os produtos durem mais e gerem menos lixo'],['Detalhamento','com um selo de durabilidade visível na embalagem']]},
 B:{t:'Comida boa no lixo',d:'A fruta manchada vai para a caçamba atrás do mercado.',a:4,p:'Comida no prato',e:[['Agente','as prefeituras'],['Ação','criar bancos de alimentos perto de feiras e mercados'],['Meio','parcerias com supermercados, feirantes e cozinhas comunitárias'],['Finalidade','que a comida boa chegue à mesa, e não ao lixo'],['Detalhamento','com coleta diária em veículo refrigerado']]},
 C:{t:'Escolha que nem todos têm',d:'O produto sustentável custa mais, e a coleta seletiva não passa na rua.',a:5,p:'Sustentável para todos',e:[['Agente','o Ministério das Cidades, em parceria com as prefeituras'],['Ação','levar coleta seletiva e feiras de produtores aos bairros populares'],['Meio','verba federal e contratos com cooperativas de catadores'],['Finalidade','que consumir bem não dependa da renda nem do endereço'],['Detalhamento','com o calendário da coleta divulgado em escolas e postos de saúde']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a reciclagem seja conhecida, estabelecer o consumo sustentável no Brasil ainda esbarra na cultura do descarte.'],
 ['v','De fato, uma loja troca a coleção toda semana e queima o preço no domingo. A blusa usada uma vez vai para o saco preto, junto com a etiqueta, e termina na mão de uma catadora.'],
 ['a','A blusa quase nova no aterro dá força à personagem de “Estamira”, documentário de Marcos Prado sobre uma catadora do Rio de Janeiro, para quem o verdadeiro lixo são os valores falidos da sociedade.'],
 ['g','Assim, separar o plástico do papel é o segundo passo, porque o primeiro acontece antes, na hora de não comprar.']];
window.TEMA={
 titulo:'Consumo sustentável',selos:['Tema para casa 87','ENEM'],arte:'Sacola rasgada com a Terra dentro, que ganha um remendo a cada etapa',
 frase:'A <b>necessidade</b> de se <b>estabelecer</b> o <b>consumo sustentável</b> no <b>Brasil</b>',
 fim:'A sacola segura o planeta',ganhos:{leu:'O primeiro remendo fechou um rasgo',visto:'Mais um remendo na sacola'},
 videos:['metade','citou','isso','ademais'],
 textos:['Uma Terra só não dá conta','Um quilo de lixo por dia'],
 numeros:[['4,5%','do lixo produzido no Brasil foi efetivamente reciclado.','Ministério das Cidades, no Monitor Mercantil, 04/05/2026',1],
  ['40%','do lixo do Brasil teve destino incorreto em 2025.','Abrema, no Monitor Mercantil, 04/05/2026',0],
  ['83%','dos brasileiros ouvidos já deixaram de comprar produto sustentável por causa do preço.','Serasa e Opinion Box, no Monitor Mercantil, 02/06/2026',1],
  ['60%','do desperdício de alimentos no mundo acontece dentro de casa.','ONU Brasil, 30/03/2026',0,'casa',6,10]],
 lenteFrase:'A <mark class="m1">necessidade</mark> de se <b>estabelecer</b> o <b>consumo sustentável</b> no <mark class="m2">Brasil</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Necessidade de se estabelecer” pede mostrar por que o consumo precisa mudar já.'],['Social','Quem é mais afetado?','Famílias pobres, catadores e quem mora perto de lixões.'],['Emocional','Que valores estão em jogo?','Responsabilidade, respeito à natureza e justiça com as próximas gerações.']],
 lados:['O cuidado com o planeta já é direito e dever de todos','O país compra, desperdiça e descarta sem limite'],
 lado1:'Constituição: natureza para as próximas gerações',mapaImg:'ilha',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
