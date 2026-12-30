/* Tema 39 · moradia segura. Conteúdo aprovado pelo professor Cadu em 27/12/2026.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'cortico',a:'Aluísio Azevedo',b:'O Cortiço',r:'Hoje, o cortiço virou encosta e beira de córrego.',m:'O romance mostra famílias pobres amontoadas em habitações precárias no Rio do século XIX.',p:'Introdução',c:'br'},
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'A favela, à beira do Tietê, era o cômodo que a cidade não queria ver.',m:'A autora narra a vida na favela do Canindé, à beira do rio Tietê.',p:'Introdução',c:'la'},
 {o:'cidade',a:'Constituição Federal',b:'Política urbana',r:'A cidade deve garantir o bem-estar de quem mora nela.',m:'A Constituição ordena o crescimento da cidade e exige planejamento.',p:'Lado 1',c:'gr'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'A família não escolhe a encosta: tem a cidadania mutilada.',m:'O geógrafo mostra a cidadania mutilada de quem vive em territórios esquecidos pelo Estado.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A prevenção está na lei e não chega à vida.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'krenak',a:'Ailton Krenak',b:'Ideias para Adiar o Fim do Mundo',r:'Ele critica quem trata a natureza só como recurso.',m:'O pensador critica a humanidade que se separa da natureza.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Ocupação sem escolha',d:'Sem moradia acessível, a família constrói onde pode.',a:3,p:'Casa fora do risco',e:[['Agente','o Ministério das Cidades'],['Ação','ampliar a oferta de moradia popular em áreas seguras'],['Meio','o Minha Casa, Minha Vida, com prioridade às famílias de áreas de risco'],['Finalidade','que ninguém precise construir na encosta'],['Detalhamento','com reassentamento perto do antigo bairro']]},
 B:{t:'Prevenção no papel',d:'Faltam planos e mapas de risco na maioria das cidades.',a:4,p:'Prevenção de verdade',e:[['Agente','o governo federal, em parceria com as prefeituras'],['Ação','financiar planos e mapas de risco nos municípios'],['Meio','repasses condicionados à entrega desses instrumentos'],['Finalidade','que a prevenção saia do papel'],['Detalhamento','com assistência técnica às cidades pequenas']]},
 C:{t:'Clima mais extremo',d:'Chuvas mais intensas tornam as tragédias mais frequentes.',a:5,p:'Cidade preparada',e:[['Agente','as Defesas Civis municipais'],['Ação','adaptar os bairros periféricos ao clima extremo'],['Meio','obras de drenagem, contenção de encostas e sistemas de alerta'],['Finalidade','que a chuva forte não vire tragédia'],['Detalhamento','com simulados de evacuação nas comunidades']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a Constituição prometa cidades voltadas ao bem-estar dos moradores, as populações periféricas seguem sem moradia segura diante dos desastres climáticos.'],
 ['v','De fato, sem renda para comprar um terreno firme, muitas famílias constroem na encosta ou na beira do córrego. No Morro da Oficina, em Petrópolis, um deslizamento destruiu dezenas de casas em uma área já mapeada como de alto risco.'],
 ['a','À luz de Milton Santos, em “O Espaço do Cidadão”, trata-se de uma cidadania mutilada, pois o valor de cada pessoa depende do lugar onde ela vive.'],
 ['g','Assim, a família da encosta perde o direito à moradia segura muito antes da chuva, no dia em que o risco se torna o único endereço possível.']];
window.TEMA={
 titulo:'Moradia segura',selos:['Tema da sala 1','ENEM'],arte:'Encosta com casas, que fica mais segura a cada etapa',
 frase:'Caminhos para garantir o <b>direito à moradia segura</b> às <b>populações periféricas</b> diante dos <b>desastres climáticos</b> no Brasil',
 fim:'A encosta está segura',ganhos:{leu:'Base firme na encosta',visto:'Muro de contenção na encosta'},
 videos:['metade','citou','isso','ademais'],
 textos:['O que é moradia adequada','Dois mil municípios sob risco','16,4 milhões em favelas','O risco também é construído','O que a lei já manda fazer'],
 numeros:[['9 em cada 10','cidades brasileiras já registraram ao menos um desastre, de 1991 a 2024.','Agência FAPESP, 13/07/2026',1,'casa',9],
  ['24,7 milhões','de pessoas foram afetadas por desastres no país em 2024 e 2025.','Atlas Digital de Desastres, na Agência FAPESP, 20/10/2026',1],
  ['5,77 milhões','de moradias faltavam no Brasil em 2024.','Fundação João Pinheiro',0],
  ['7 em cada 10','moradores de favelas são pretos ou pardos.','IBGE, Censo 2022',0,'pessoa',7]],
 lenteFrase:'<mark class="m1">Caminhos</mark> para garantir o direito à moradia <b>segura</b> às <mark class="m2">populações periféricas</mark> diante dos desastres climáticos no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','Caminhos para garantir moradia segura diante das chuvas extremas.'],['Social','Quem é mais afetado?','Moradores de periferias, encostas e margens de rios.'],['Emocional','Que valores estão em jogo?','Segurança, dignidade e direito à cidade.']],
 lados:['O Brasil já tem bases para a moradia segura','A periferia segue exposta ao desastre'],
 lado1:'Constituição: a cidade para todos',mapaImg:'cortico',escala:{dimenstein:'d',krenak:'k'},
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
