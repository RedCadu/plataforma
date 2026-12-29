/* Tema 87 · Desertificação e água (UFGD, para casa 57). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'graciliano',a:'Graciliano Ramos',b:'Vidas Secas',r:'Falta água, e a família perde também a casa e o futuro.',m:'No romance, a família de Fabiano anda pelo sertão em fuga da seca e da miséria.',p:'Introdução',c:'br'},
 {o:'quinze',a:'Rachel de Queiroz',b:'O Quinze',r:'A terra sem água empurra famílias inteiras para a estrada.',m:'No romance, o vaqueiro Chico Bento parte com a família a pé, expulso pela seca de 1915.',p:'Introdução',c:'la'},
 {o:'arvorelei',a:'Política Nacional de Combate à Desertificação',b:'Uso sustentável da terra',r:'O país já tem uma política própria para cuidar do solo seco.',m:'A lei prevê prevenir a degradação da terra e reduzir os efeitos da seca.',p:'Lado 1',c:'gr'},
 {o:'euclides',a:'Euclides da Cunha',b:'Os Sertões',r:'O deserto também é feito pelo machado e pelo fogo.',m:'O escritor aponta o homem como um fazedor de desertos, por causa das queimadas e da destruição da mata.',p:'Lado 2, caminho A',c:'br'},
 {o:'josue',a:'Josué de Castro',b:'Geografia da Fome',r:'A fome do sertão nasce da seca e também da desigualdade.',m:'O médico mostra que a fome não se explica só pela natureza: a pobreza e a posse da terra pesam.',p:'Lado 2, caminho B',c:'cr'},
 {o:'faoro',a:'Raymundo Faoro',b:'Os Donos do Poder',r:'A água chega primeiro a quem está perto do poder.',m:'O jurista mostra um Estado usado em benefício de grupos privilegiados.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Terra gasta pelo homem',d:'A mata vira lenha, a chuva leva o solo, e a roça não nasce.',a:3,p:'Caatinga de pé',e:[['Pede','o replantio da Caatinga e a assistência a quem vive da terra'],['Vantagem','o solo volta a guardar água, e a família fica no campo']]},
 B:{t:'Roça perdida, prato vazio',d:'Sem água, o agricultor perde a colheita e compra comida fiado.',a:4,p:'Cisterna no quintal',e:[['Pede','cisternas e apoio ao plantio adaptado ao Semiárido'],['Vantagem','há comida na mesa mesmo no ano sem chuva']]},
 C:{t:'Água para poucos',d:'O canal passa ao lado, e a torneira do povoado continua seca.',a:5,p:'Água até a torneira',e:[['Pede','redes locais que levem a água das grandes obras aos povoados'],['Vantagem','a família não depende de favor para beber água']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora existam cisternas e canais, a desertificação e a escassez de água ainda expulsam populações brasileiras da própria terra.'],
 ['v','De fato, um agricultor derruba a mata da beira do riacho para vender lenha e abrir pasto. A terra descoberta endurece, a chuva escorre sem entrar no chão, e o poço seca antes de setembro.'],
 ['a','O poço seco depois da derrubada confirma “Os Sertões”, de Euclides da Cunha, no qual o homem é um terrível fazedor de desertos, pois o machado e a queimada agravam o castigo do clima.'],
 ['g','Assim, levar água sem recuperar a terra equivale a encher um balde furado, e o sertanejo continua à espera da próxima seca.']];
window.TEMA={
 titulo:'Desertificação e água',selos:['Tema para casa 57','UFGD'],fecho:true,arte:'Cisterna vazia ao lado de um mandacaru, que se enche a cada etapa',
 frase:'O <b>impacto</b> da <b>desertificação</b> e da <b>escassez de água</b> na <b>vida</b> das <b>populações brasileiras</b>',
 fim:'A cisterna está cheia',ganhos:{leu:'A primeira água caiu na cisterna',visto:'A água da cisterna subiu mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['O clima árido chegou ao Brasil','Terra perdida, gente em fuga','A água que precisa chegar'],
 numeros:[['39 milhões','de brasileiros vivem em locais ameaçados pela desertificação.','Agência Brasil, no Brasil de Fato, 15/08/2026',1],
  ['42,6%','da vegetação nativa da Caatinga já foi suprimida.','Agência Brasil, no Brasil de Fato, 15/08/2026',0],
  ['121.240','cisternas foram entregues pelo governo federal desde 2023, para guardar água da chuva.','Agência Gov, 07/06/2026',1]],
 lenteFrase:'O <mark class="m1">impacto</mark> da <b>desertificação</b> e da <b>escassez de água</b> na <b>vida</b> das <mark class="m2">populações brasileiras</mark>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “impacto” pede os efeitos na vida das pessoas: saúde, comida, renda e moradia.'],['Social','Quem é mais afetado?','Agricultores familiares, moradores do Semiárido e mulheres que buscam água longe de casa.'],['Emocional','Que valores estão em jogo?','Dignidade, permanência na terra e cuidado com a natureza.']],
 lados:['O país já tem política e obras contra a seca','A terra se esgota, e a água não chega a todos'],
 lado1:'Política Nacional: cuidado com o solo',mapaImg:'graciliano',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
