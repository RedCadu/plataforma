/* Tema para casa 88 · Corrupção e democracia (ENEM). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'suassuna',a:'Ariano Suassuna',b:'O Auto da Compadecida',r:'A regra vale para uns e muda diante do dinheiro.',m:'Na peça, o enterro do cachorro só é aceito quando aparece um testamento com dinheiro.',p:'Introdução',c:'br'},
 {o:'saramago',a:'José Saramago',b:'Ensaio sobre a Lucidez',r:'Quando a confiança acaba, o voto perde força.',m:'No romance, a maioria da capital vota em branco, e os governantes tratam o protesto como ameaça.',p:'Introdução',c:'la'},
 {o:'balanca',a:'Lei de Improbidade Administrativa',b:'Punição ao desvio',r:'O país já tem como cobrar quem usa mal o dinheiro público.',m:'A lei prevê a perda da função pública e a devolução do dinheiro por quem comete o desvio.',p:'Lado 1',c:'gr'},
 {o:'faoro',a:'Raymundo Faoro',b:'Os Donos do Poder',r:'O contrato público vai para o amigo, e não para o melhor projeto.',m:'O jurista mostra o patrimonialismo, a estrutura pública colocada a serviço de interesses privados.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A verba desviada deixa o direito só no papel.',m:'O jornalista mostra direitos garantidos na lei e ausentes na vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'freire',a:'Paulo Freire',b:'Pedagogia da Autonomia',r:'Achar que nada muda ajuda quem não quer ser fiscalizado.',m:'O educador critica o fatalismo, a ideia de que a realidade é assim mesmo e não pode mudar.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'O público tratado como privado',d:'A obra da creche fica com o parente de quem decide.',a:3,p:'Contas à vista de todos',e:[['Agente','a Controladoria-Geral da União, em parceria com as prefeituras'],['Ação','publicar cada contrato e cada obra em linguagem simples'],['Meio','um painel digital com mapa, preço, empresa e prazo'],['Finalidade','que o dinheiro de todos não sirva a interesses particulares'],['Detalhamento','com um canal de denúncia que proteja a identidade de quem avisa']]},
 B:{t:'Direito que some no caminho',d:'O dinheiro desviado vira posto sem remédio e escola sem merenda.',a:4,p:'Verba que chega',e:[['Agente','os tribunais de contas'],['Ação','acompanhar a verba da saúde e da educação até a entrega'],['Meio','visitas de surpresa a escolas, postos e obras'],['Finalidade','que o imposto volte à população como serviço'],['Detalhamento','com um relatório público a cada semestre']]},
 C:{t:'Descrença que afasta',d:'A frase “é tudo igual” vira desculpa para não participar.',a:5,p:'Cidadão que acompanha',e:[['Agente','o Ministério da Educação'],['Ação','levar oficinas de controle social ao ensino médio'],['Meio','projetos em que os alunos consultem os gastos da própria cidade'],['Finalidade','que o jovem participe da vida pública em vez de desistir dela'],['Detalhamento','com visitas aos conselhos e à câmara municipal']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o país tenha criado leis de transparência, a corrupção continua a enfraquecer a democracia brasileira.'],
 ['v','De fato, uma escola orçada para receber trezentas crianças para na laje. O dinheiro acabou, a empresa pertence ao primo do secretário, e o mato cresce entre as colunas durante dois mandatos.'],
 ['a','O contrato do primo é um caso do patrimonialismo descrito por Raymundo Faoro, em “Os Donos do Poder”, pois um pequeno grupo administra o bem público como se fosse propriedade particular.'],
 ['g','Assim, a obra parada custa duas vezes, no imposto já pago e na confiança perdida do eleitor, base de qualquer democracia.']];
window.TEMA={
 titulo:'Corrupção e democracia',selos:['Tema para casa 88','ENEM'],arte:'Prédio público com colunas rachadas, que se erguem uma a uma a cada etapa',
 frase:'Os <b>impactos</b> da <b>corrupção</b> no <b>enfraquecimento</b> da <b>democracia brasileira</b>',
 fim:'As colunas estão firmes',ganhos:{leu:'A primeira coluna ficou de pé',visto:'Mais uma coluna de pé'},
 videos:['metade','citou','isso','ademais'],
 textos:['A nota baixa do Brasil','Lei existe, falta fiscalizar'],
 numeros:[['35 pontos','em 100 foi a nota do Brasil no índice de 2025. A média mundial foi 42.','Transparência Internacional, na Exame, 10/02/2026',1],
  ['65%','dos brasileiros preferem a democracia a qualquer outro regime. Em 2022, eram 71%.','Quaest, na Band, 10/11/2026',0],
  ['52%','dos brasileiros de 16 anos ou mais não confiam nos partidos políticos.','Datafolha, no portal Acessa, 11/03/2026',1]],
 lenteFrase:'Os <mark class="m1">impactos</mark> da <b>corrupção</b> no <b>enfraquecimento</b> da <mark class="m2">democracia brasileira</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Impactos” pede os efeitos da corrupção na vida pública, e não uma lista de escândalos.'],['Social','Quem é mais afetado?','Quem depende da escola, da creche e do posto de saúde públicos.'],['Emocional','Que valores estão em jogo?','Confiança, honestidade e respeito ao que é de todos.']],
 lados:['O país já tem leis para punir o desvio','O desvio tira direitos e a confiança no voto'],
 lado1:'Lei de Improbidade: desvio tem punição',mapaImg:'suassuna',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
