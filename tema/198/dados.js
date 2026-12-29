/* Tema para casa 77 · adultização infantil (UNESP). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'ziraldo',a:'Ziraldo',b:'O Menino Maluquinho',r:'O menino do livro teve o que a adultização tira: tempo de ser criança.',m:'O livro conta a infância de um menino alegre, cheio de amigos, brincadeiras e invenções.',p:'Introdução',c:'br'},
 {o:'truman',a:'Peter Weir',b:'O Show de Truman',r:'A criança filmada desde o berço também não escolheu o palco.',m:'No filme, Truman tem a vida transmitida desde o nascimento, sem saber nem consentir.',p:'Introdução',c:'la'},
 {o:'eca',a:'Constituição Federal',b:'Prioridade absoluta',r:'A criança já vem antes do lucro, e a regra põe isso em prática.',m:'A Constituição dá prioridade absoluta aos direitos da criança e divide o dever entre família, sociedade e Estado.',p:'Lado 1',c:'gr'},
 {o:'bauman',a:'Zygmunt Bauman',b:'Vida para Consumo',r:'A criança que anuncia produtos vira ela mesma um produto.',m:'O sociólogo descreve uma sociedade em que as pessoas são, ao mesmo tempo, consumidoras e mercadorias.',p:'Lado 2, caminho A',c:'br'},
 {o:'zuboff',a:'Shoshana Zuboff',b:'A Era do Capitalismo de Vigilância',r:'A plataforma lucra com o tempo da criança diante da tela.',m:'A autora mostra como as plataformas transformam a experiência humana em dado e em lucro.',p:'Lado 2, caminho B',c:'cr'},
 {o:'haidt',a:'Jonathan Haidt',b:'A Geração Ansiosa',r:'A família cuida da rua e esquece a tela.',m:'O psicólogo aponta excesso de proteção no mundo real e falta de proteção no mundo virtual.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Infância à venda',d:'A menina apresenta cosméticos, e a loja manda mais produtos.',a:3,p:'Infância sem preço',e:[['Pede','que nenhuma criança trabalhe como vitrine de marcas'],['Vantagem','ela volta a brincar sem ter de vender']]},
 B:{t:'Algoritmo que premia',d:'O vídeo da criança com pose de adulto alcança mais gente.',a:4,p:'Regra com cobrança',e:[['Pede','que a lei seja fiscalizada e a plataforma pare de impulsionar a exposição infantil'],['Vantagem','deixa de ser lucrativo apressar a infância']]},
 C:{t:'Casa sem companhia',d:'O pai entrega o celular no jantar e não vê o que passa na tela.',a:5,p:'Adulto por perto',e:[['Pede','que a família acompanhe a vida digital dos filhos, com apoio da escola'],['Vantagem','a regra encontra, em casa, alguém que a faça valer']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora regulamentar as redes seja um passo necessário, a lei sozinha não impede a adultização das crianças.'],
 ['v','De fato, uma menina de nove anos grava vídeos de maquiagem, cumpre horário de publicação e chora quando perde seguidores. No recreio, ela não corre com as colegas, para não desmanchar o cabelo.'],
 ['a','O recreio parado lembra Raquel, de “A Bolsa Amarela”, de Lygia Bojunga, menina com vontade de crescer depressa por achar a criança pouco ouvida, pois, nos dois casos, falta aos adultos escutar a infância.'],
 ['g','Assim, a regra tira o vídeo do ar, mas só uma família atenta devolve à criança a brincadeira roubada.']];
window.TEMA={
 titulo:'Adultização infantil',selos:['Tema para casa 77','UNESP'],fecho:true,arte:'Balanço de parquinho desmontado, que ganha uma peça a cada etapa',
 frase:'<b>Adultização</b> das <b>crianças</b>: <b>regulamentar as redes</b> é a <b>solução</b>?',
 fim:'O balanço voltou a voar',ganhos:{leu:'A primeira peça do balanço entrou',visto:'Mais uma peça no balanço'},
 videos:['metade','citou','isso','ademais'],
 textos:['A tela abriu o mundo adulto','O vídeo que sacudiu o país','Novas regras para as plataformas'],
 numeros:[['84%','dos usuários de internet de 11 a 17 anos viram divulgação de produtos ou marcas nem sempre identificada como propaganda.','Cetic.br, TIC Kids Online Brasil 2025',1],
  ['33%','das crianças de 9 a 10 anos relataram ter usado redes sociais em 12 meses.','Cetic.br, TIC Kids Online Brasil 2025',0],
  ['63.214','denúncias de imagens de abuso e exploração sexual infantil na internet foram recebidas em 2025.','SaferNet, na Agência Brasil, 10/02/2026',1]],
 lenteFrase:'<b>Adultização</b> das <mark class="m2">crianças</mark>: <b>regulamentar as redes</b> é a <mark class="m1">solução</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','“Solução” pede uma resposta: a regra resolve sozinha ou precisa de companhia?'],['Social','Quem é mais afetado?','Crianças expostas por adultos e famílias sem orientação.'],['Emocional','Que valores estão em jogo?','Proteção, respeito ao tempo da infância e responsabilidade.']],
 lados:['A regra põe limite nas plataformas','Sem família e fiscalização, a regra não basta'],
 lado1:'Constituição Federal: criança em primeiro lugar',mapaImg:'ziraldo',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
