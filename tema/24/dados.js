/* Tema para casa 24 · Feminicídio (Vestibular). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'atwood',a:'Margaret Atwood',b:'O Conto da Aia',r:'A ideia de posse sobre a mulher está na origem do crime.',m:'No romance, as mulheres são tratadas como propriedade.',p:'Introdução',c:'br'},
 {o:'cortico',a:'Aluísio Azevedo',b:'O Cortiço',r:'O vizinho ainda ouve e se cala, como no cortiço.',m:'No romance, a violência contra a mulher acontece à vista de todos e é tratada como normal.',p:'Introdução',c:'la'},
 {o:'penha',a:'Lei Maria da Penha',b:'Proteção à mulher',r:'A lei tirou a violência doméstica do silêncio de casa.',m:'Criou mecanismos contra a violência doméstica, como as medidas protetivas.',p:'Lado 1',c:'gr'},
 {o:'sueli',a:'Sueli Carneiro',b:'Racismo, Sexismo e Desigualdade no Brasil',r:'A proteção chega por último à mulher negra.',m:'A filósofa mostra que o racismo e o sexismo se somam na vida da mulher negra, a mais atingida.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'Direito com hora para fechar é direito de papel.',m:'O jornalista mostra leis avançadas que não chegam à vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'chimamanda2',a:'Chimamanda Ngozi Adichie',b:'Sejamos Todos Feministas',r:'Educar para o respeito é proteger antes da violência.',m:'A escritora defende educar meninos e meninas para a igualdade.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Medida sem fiscalização',d:'A ordem existe, mas ninguém confere se ela é cumprida.',a:3,p:'Medida que protege',e:[['Agente','o Poder Judiciário, com as polícias'],['Ação','fiscalizar as medidas protetivas'],['Meio','monitoramento eletrônico do agressor'],['Finalidade','que a ordem judicial funcione'],['Detalhamento','com botão de pânico para a vítima']]},
 B:{t:'Atendimento limitado',d:'A delegacia da mulher fecha à noite e no fim de semana.',a:4,p:'Atendimento 24 horas',e:[['Agente','os governos estaduais'],['Ação','ampliar as delegacias da mulher'],['Meio','funcionamento ininterrupto'],['Finalidade','que a vítima seja acolhida a qualquer hora'],['Detalhamento','com equipe de psicólogas e assistentes sociais']]},
 C:{t:'Cultura de posse',d:'O controle passa por cuidado, e a vítima ainda é culpada.',a:5,p:'Educar para a igualdade',e:[['Agente','o Ministério da Educação'],['Ação','incluir a educação de gênero nas escolas'],['Meio','projetos sobre respeito e relacionamentos'],['Finalidade','que a cultura de posse seja desconstruída'],['Detalhamento','com formação de professores']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei brasileira tenha avançado, a proteção contra o feminicídio ainda esbarra no desafio da cultura de posse.'],
 ['v','De fato, depois da separação, um homem vigia a porta do trabalho da ex-mulher e liga dezenas de vezes por dia. Ela pede ajuda, e a família dele responde com a frase de sempre, “é só ciúme”.'],
 ['a','O ciúme usado como desculpa revela a ordem analisada por Heleieth Saffioti, em “Gênero, Patriarcado, Violência”, pois o patriarcado concede ao homem um suposto direito de mandar na mulher, garantido até pela violência.'],
 ['g','Assim, a medida protetiva chega ao papel, mas não ao pensamento de quem ainda confunde amor com propriedade.']];
window.TEMA={
 titulo:'Feminicídio',selos:['Tema para casa 24','Vestibular'],arte:'Casa no escuro, cercada por luzes que se acendem uma a uma a cada etapa',
 frase:'A <b>proteção</b> contra o <b>feminicídio</b>: <b>avanços e desafios</b>',
 fim:'Todas as luzes estão acesas',ganhos:{leu:'A primeira luz se acendeu',visto:'Mais uma luz em volta da casa'},
 videos:['metade','citou','isso','ademais'],
 textos:['A lei deu nome ao crime','Proteger antes que seja tarde'],
 numeros:[['Mais de 1 milhão','de atendimentos foram feitos pelo Ligue 180, canal de apoio à mulher, de janeiro a julho de 2026.','SBT News, 19/08/2026',1],
  ['80%','das unidades policiais especializadas no atendimento à mulher ainda não funcionam 24 horas.','Ministério da Justiça, na Agência Gov, 07/08/2026',0],
  ['85%','das medidas protetivas de urgência são analisadas pela Justiça em até 24 horas.','Conselho Nacional de Justiça, na CNN Brasil, julho de 2026',1],
  ['132.025','descumprimentos de medidas protetivas foram registrados no Brasil em 2025.','Anuário Brasileiro de Segurança Pública, na CNN Brasil, 23/07/2026',0]],
 lenteFrase:'A <b>proteção</b> contra o <mark class="m2">feminicídio</mark>: <mark class="m1">avanços e desafios</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Avanços e desafios” pede os dois lados: o que a lei conquistou e o que ainda falha.'],['Social','Quem é mais afetado?','Mulheres em relacionamentos abusivos.'],['Emocional','Que valores estão em jogo?','Segurança, dignidade e liberdade.']],
 lados:['A lei avançou e criou uma rede de proteção','A fiscalização, o horário e a cultura ainda falham'],
 lado1:'Lei Maria da Penha: proteção organizada',mapaImg:'atwood',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
