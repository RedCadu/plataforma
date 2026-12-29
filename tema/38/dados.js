/* Tema 38 (para casa) · desastres naturais. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'graciliano',a:'Graciliano Ramos',b:'Vidas Secas',r:'O desastre castiga mais quem não tem proteção.',m:'No romance, a seca expulsa a família de Fabiano, sem que ninguém a proteja.',p:'Introdução',c:'br'},
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'A área de risco ainda é a última a receber obras.',m:'A autora mostra a favela como o cômodo dos fundos, com tudo o que a cidade não quer ver.',p:'Introdução',c:'la'},
 {o:'cidade',a:'Estatuto da Cidade',b:'Cidades sustentáveis',r:'Planejar a cidade já inclui mapear as áreas de risco.',m:'Garante o direito a cidades sustentáveis e orienta o planejamento urbano.',p:'Lado 1',c:'gr'},
 {o:'harvey',a:'David Harvey',b:'Cidades Rebeldes',r:'O preço do terreno seguro empurra os pobres para o risco.',m:'O geógrafo mostra a cidade tratada como investimento, que afasta os pobres das melhores áreas.',p:'Lado 2, caminho A',c:'br'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'O aviso falha justamente no bairro mais esquecido.',m:'O geógrafo mostra a cidadania mutilada de quem vive em territórios esquecidos pelo Estado.',p:'Lado 2, caminho B',c:'cr'},
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'Passada a notícia, quem perdeu tudo volta a ser esquecido.',m:'A escritora mostra a vida nas margens que a cidade não quer ver.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Moradia em risco',d:'Sem renda, a família ocupa a encosta e a margem do rio.',a:3,p:'Moradia segura',e:[['Agente','o Ministério das Cidades'],['Ação','realocar famílias de áreas de risco'],['Meio','programas habitacionais em locais seguros'],['Finalidade','que ninguém more onde pode morrer'],['Detalhamento','com participação dos moradores']]},
 B:{t:'Alerta que não chega',d:'O sistema de aviso falha no lugar de maior perigo.',a:4,p:'Alerta que chega',e:[['Agente','a Defesa Civil'],['Ação','ampliar os sistemas de alerta'],['Meio','mensagens de celular, sirenes e treinamento das comunidades'],['Finalidade','que a população saia a tempo'],['Detalhamento','com simulações periódicas']]},
 C:{t:'Reconstrução lenta',d:'Quem perde tudo demora a se reerguer.',a:5,p:'Recomeço rápido',e:[['Agente','o governo federal'],['Ação','criar fundos de reconstrução'],['Meio','o auxílio imediato às famílias atingidas'],['Finalidade','que o recomeço seja rápido'],['Detalhamento','com prioridade aos mais pobres']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a prevenção de desastres naturais já esteja prevista em lei, as populações vulneráveis do Brasil sofrem mais e demoram mais a se reerguer.'],
 ['v','De fato, na primeira semana depois do temporal, chegam doações, câmeras e promessas. Seis meses mais tarde, uma família ainda dorme no ginásio, atrás de um lençol pendurado, à espera da casa nova.'],
 ['a','O lençol no lugar da parede retrata o abandono estudado por Norma Valencio, pesquisadora da sociologia dos desastres, pois, no abrigo, a família perde a privacidade e espera uma moradia sempre adiada.'],
 ['g','Assim, a chuva dura uma noite, e o desastre continua por anos na vida de quem já tinha menos.']];
window.TEMA={
 titulo:'Desastres naturais',selos:['Tema para casa 38','ENEM'],arte:'Guarda-chuva rasgado sobre uma casa, que se fecha um pedaço a cada etapa',
 frase:'A <b>prevenção de desastres naturais</b> e a <b>proteção</b> de <b>populações vulneráveis</b> no Brasil',
 fim:'A casa ficou seca e segura',ganhos:{leu:'O primeiro rasgo foi fechado',visto:'O guarda-chuva cobriu mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['Milhões vivem em áreas de risco','A lei existe, e a prática falha','O perigo já é conhecido'],
 numeros:[['1 em cada 4','cidades pesquisadas tem protocolo para agir em desastres naturais.','IBGE, dados de 2025, na Folha de Pernambuco, 25/11/2026',1,'casa',1,4],
  ['25,2%','dos municípios relataram deslizamentos na pesquisa de 2025. Na de 2020, foram 17,1%.','IBGE, no Diário do Grande ABC, 11/11/2026',0],
  ['11,7%','dos municípios pesquisados acompanham o nível e a vazão da água em rios, reservatórios ou galerias.','IBGE, dados de 2025, na Folha de Pernambuco, 25/11/2026',1],
  ['22%','dos órgãos de defesa civil nas cidades pesquisadas têm uma única pessoa.','Cemaden, 21/12/2026',0]],
 lenteFrase:'A <mark class="m1">prevenção</mark> de desastres naturais e a <b>proteção</b> de <mark class="m2">populações vulneráveis</mark> no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','“Prevenção” pede agir antes da chuva, e não só depois da tragédia.'],['Social','Quem é mais afetado?','Moradores de encostas e de margens de rios.'],['Emocional','Que valores estão em jogo?','Segurança, vida e responsabilidade pública.']],
 lados:['O Brasil já tem leis para planejar e prevenir','Os mais pobres sofrem mais com os desastres'],
 lado1:'Estatuto da Cidade: planejar para prevenir',mapaImg:'graciliano',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
