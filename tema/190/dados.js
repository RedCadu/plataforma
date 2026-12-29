/* Tema para casa 49 · Soberania e Amazônia (EsPCEx). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:"rondon",a:"Marechal Rondon",b:"As linhas telegráficas de Rondon",r:"Proteger o território também é respeitar quem vive nele.",m:"O militar mato-grossense levou o telégrafo ao interior e defendeu o contato pacífico com os povos indígenas.",p:"Introdução",c:"br",semDe:true},
 {o:"erva",a:"Companhia Matte Laranjeira",b:"O domínio da Matte Laranjeira na fronteira",r:"Onde o Estado não chega, outro poder manda.",m:"No sul do antigo Mato Grosso, junto ao Paraguai, uma única empresa controlou terras, portos e trabalhadores.",p:"Introdução",c:"la",semDe:true},
 {o:"constituicao",a:"Constituição Federal",b:"Soberania nacional",r:"Defender o território é defender a base da República.",m:"A Constituição põe a soberania como o primeiro fundamento da República.",p:"Lado 1",c:"gr"},
 {o:"milton",a:"Milton Santos",b:"O Espaço do Cidadão",r:"Sem escola nem posto, o morador da fronteira tem a cidadania mutilada.",m:"O geógrafo mostra que o valor da pessoa depende do lugar onde ela vive.",p:"Lado 2, caminho A",c:"br"},
 {o:"lutz",a:"José Lutzenberger",b:"Fim do Futuro?",r:"Vender a floresta aos pedaços é perder o território aos poucos.",m:"O ecologista critica um progresso que gasta a natureza como se ela não tivesse fim.",p:"Lado 2, caminho B",c:"cr"},
 {o:"marcal",a:"Marçal de Souza",b:"A denúncia de Marçal ao papa",r:"Quem vive na floresta avisa primeiro e é ouvido por último.",m:"Em Manaus, o líder Guarani denunciou ao papa a invasão das terras indígenas. Foi assassinado três anos depois.",p:"Lado 2, caminho C",c:"br"}];
const CAMINHOS={
 A:{t:"Fronteira sem serviços",d:"Sem escola, posto e internet, o crime vira o maior patrão da região.",a:3,p:"Estado que chega antes",e:[["Pede","que escola, saúde e segurança cheguem juntas à fronteira"],["Vantagem","o morador vira aliado do país, e não mão de obra do crime"]]},
 B:{t:"Riqueza que sai pelo rio",d:"Ouro e madeira vão embora, e o estrago fica na floresta.",a:4,p:"Riqueza com a floresta em pé",e:[["Pede","que a renda venha da mata viva, com pesquisa e produção local"],["Vantagem","o país ganha com a Amazônia sem perdê-la"]]},
 C:{t:"Guardiões sem proteção",d:"Quem denuncia a invasão vira alvo dos invasores.",a:5,p:"Guardiões ao lado do país",e:[["Pede","que indígenas e ribeirinhos sejam protegidos e ouvidos"],["Vantagem","a pátria ganha olhos em toda a floresta"]]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o país vigie o território com radares e tropas, a soberania nacional continua frágil nas fronteiras e na Amazônia.'],
 ['v','De fato, em uma vila à beira do rio, a escola fecha por falta de professor, e o posto de saúde abre uma vez por mês. O garimpo ilegal paga em dia e contrata o filho do pescador.'],
 ['a','O emprego oferecido pelo crime confirma a análise da geógrafa Bertha Becker, estudiosa da Amazônia, sobre a fragilidade do Estado na região, pois a presença pública é a principal reivindicação de quem vive ali.'],
 ['g','Assim, a fronteira se defende com soldado e também com escola, ciência e trabalho para manter a floresta em pé.']];
window.TEMA={
 titulo:"Soberania e Amazônia",selos:["Tema para casa 49", "EsPCEx"],fecho:true,arte:"Escudo feito de folhas, com pedaços faltando, que se completa a cada etapa",
 frase:"A <b>soberania nacional</b> e os <b>desafios</b> da <b>proteção das fronteiras</b> e da <b>Amazônia</b>",
 fim:"A floresta está protegida",ganhos:{leu:"A primeira folha entrou no escudo",visto:"Mais uma folha no escudo"},
 videos:['metade','citou','isso','ademais'],
 textos:["Fronteira longa, vigia difícil", "Amazônia é prioridade de defesa", "O garimpo ilegal adoece um povo"],
 numeros:[["54,7%", "dos municípios da Amazônia Legal têm presença de facções criminosas.", "Fórum Brasileiro de Segurança Pública, no SBT News, 03/12/2026", 1],
  ["96,8 toneladas", "de drogas foram apreendidas pelo DOF em Mato Grosso do Sul no primeiro semestre de 2026.", "A Crítica, 04/07/2026", 0],
  ["3.335 km²", "foram desmatados na Amazônia entre agosto de 2025 e julho de 2026, a menor taxa da série, iniciada em 1988.", "Inpe, no Portal Amazônia, 17/10/2026", 1]],
 lenteFrase:"A <b>soberania nacional</b> e os <mark class=\"m1\">desafios</mark> da <b>proteção</b> das <mark class=\"m2\">fronteiras e da Amazônia</mark>",
 lentes:[["Cognitivo", "O que a frase pede?", "“Desafios” pede os obstáculos para proteger o território."], ["Social", "Quem é mais afetado?", "Moradores da fronteira, ribeirinhos e povos indígenas."], ["Emocional", "Que valores estão em jogo?", "Soberania, dever, coragem e respeito aos povos da floresta."]],
 lados:["O Brasil tem lei e forças para defender o território", "O crime ocupa o espaço que o Estado deixa vazio"],
 lado1:"Constituição Federal: soberania em primeiro lugar",mapaImg:"rondon",
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
