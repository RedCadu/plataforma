/* Tema 86 · Ciência e desigualdade (UFGD, para casa 56). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'Sem justiça, a ciência pode organizar a própria desigualdade.',m:'No romance, a ciência fabrica pessoas divididas em castas, cada uma presa ao seu lugar.',p:'Introdução',c:'br'},
 {o:'revolta',a:'A Revolta da Vacina',b:'Fato histórico',r:'A ciência imposta, sem diálogo, gera medo em quem mais precisa dela.',m:'Em 1904, moradores do Rio de Janeiro reagiram à vacinação obrigatória, imposta com pouca explicação.',p:'Introdução',c:'la',semDe:true},
 {o:'constituicao',a:'Constituição Federal',b:'Incentivo à ciência',r:'A pesquisa já tem a missão de resolver problemas do país.',m:'O Estado deve promover a ciência, e a pesquisa tecnológica deve se voltar aos problemas brasileiros.',p:'Lado 1',c:'gr'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'A tecnologia moderna chega primeiro a quem pode pagar por ela.',m:'O geógrafo critica uma globalização em que a técnica serve ao dinheiro, e não às pessoas.',p:'Lado 2, caminho A',c:'br'},
 {o:'anisio',a:'Anísio Teixeira',b:'Educação Não É Privilégio',r:'Sem escola completa, o jovem pobre fica longe da ciência.',m:'O educador defende a escola pública como direito de todos, e não como vantagem de poucos.',p:'Lado 2, caminho B',c:'cr'},
 {o:'freire',a:'Paulo Freire',b:'Extensão ou Comunicação?',r:'Levar a técnica sem ouvir o povo não muda a vida dele.',m:'O educador critica o técnico que entrega o conhecimento pronto, sem dialogar com o trabalhador do campo.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Conexão pela metade',d:'A estudante depende da tela do celular e de um pacote que acaba.',a:3,p:'Conexão para todos',e:[['Pede','internet de qualidade e computadores em escolas e bibliotecas públicas'],['Vantagem','a tecnologia chega primeiro a quem mais precisa dela']]},
 B:{t:'Laboratório distante',d:'O jovem pobre estuda ciência sem nunca entrar em um laboratório.',a:4,p:'Ciência na escola pública',e:[['Pede','laboratórios e bolsas de iniciação científica nas escolas públicas'],['Vantagem','os problemas da periferia entram na pesquisa']]},
 C:{t:'Solução sem escuta',d:'O serviço vira aplicativo, e o idoso fica sem atendimento.',a:5,p:'Tecnologia com diálogo',e:[['Pede','que os serviços digitais sejam criados com os usuários e mantenham o atendimento humano'],['Vantagem','ninguém perde um direito por não saber usar a tela']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a ciência e a tecnologia batam recordes no campo, o combate às desigualdades sociais não acompanha a colheita.'],
 ['v','De fato, um drone mede a umidade de cada metro da lavoura, e a máquina planta sem motorista. A poucos quilômetros dali, uma família do assentamento perde a horta por falta de uma bomba de água.'],
 ['a','A horta seca ao lado do drone atualiza a tese de Josué de Castro, em “Geografia da Fome”, pois a falta de comida não vem da natureza, e sim da forma desigual de dividir a terra e a técnica.'],
 ['g','Assim, a invenção só vence a desigualdade quando chega primeiro a quem mais precisa dela.']];
window.TEMA={
 titulo:'Ciência e desigualdade',selos:['Tema para casa 56','UFGD'],fecho:true,arte:'Microscópio desmontado, que ganha uma peça a cada etapa',
 frase:'O <b>papel</b> da <b>ciência</b> e da <b>tecnologia</b> no <b>combate</b> às <b>desigualdades sociais</b>',
 fim:'O microscópio enxerga todos',ganhos:{leu:'A primeira peça entrou no lugar',visto:'O microscópio ganhou mais uma peça'},
 videos:['metade','citou','isso','ademais'],
 textos:['A ciência que mudou o Cerrado','Pix: inclusão com novos riscos','Conectados, mas não iguais'],
 numeros:[['38,7%','dos domicílios brasileiros tinham microcomputador em 2025.','IBGE, Pnad Contínua TIC, 2026',1],
  ['66,5%','dos idosos que não usaram a internet disseram, em 2025, que o motivo principal foi não saber utilizá-la.','IBGE, Pnad Contínua TIC, 2026',0],
  ['88%','dos domicílios da área rural já tinham internet em 2025; na área urbana, eram 95,8%.','IBGE, na Agência Gov, 03/07/2026',1]],
 lenteFrase:'O <mark class="m1">papel</mark> da <b>ciência</b> e da <b>tecnologia</b> no <b>combate</b> às <mark class="m2">desigualdades sociais</mark>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “papel” pede a função da ciência: o que ela já faz e o que falta fazer contra a desigualdade.'],['Social','Quem é mais afetado?','Estudantes de escola pública, moradores da zona rural e idosos com pouca prática digital.'],['Emocional','Que valores estão em jogo?','Justiça, solidariedade e confiança no conhecimento.']],
 lados:['A pesquisa pública já resolve problemas do país','O avanço demora a chegar a quem mais precisa'],
 lado1:'Constituição: pesquisa para o Brasil',mapaImg:'huxley',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
