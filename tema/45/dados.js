/* Tema 45 · Infância hiperconectada (ENEM). Resumo do mapa mental e dos textos motivadores do tema 19, já aprovados pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'orwell',a:'George Orwell',b:'1984',r:'Hoje, a própria criança se expõe às telas, observada por milhões.',m:'No romance, o Grande Irmão observa todos, o tempo todo, pelas teletelas.',p:'Introdução',c:'br'},
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'A criança conversa mais com o celular do que com os pais.',m:'As famílias do romance passam o dia diante de telões nas paredes da sala.',p:'Introdução',c:'la'},
 {o:'eca',a:'Convenção sobre os Direitos da Criança',b:'Tratado da ONU',r:'O interesse da criança vem em primeiro lugar, também na internet.',m:'O tratado, assinado pelo Brasil, fundamenta a proteção da criança dentro e fora de casa.',p:'Lado 1',c:'gr'},
 {o:'haidt',a:'Jonathan Haidt',b:'A Geração Ansiosa',r:'A infância do brincar virou a infância da tela.',m:'O psicólogo mostra como o smartphone substituiu a infância do brincar pela infância da tela.',p:'Lado 2, caminho A',c:'br'},
 {o:'pariser',a:'Eli Pariser',b:'O Filtro Invisível',r:'O algoritmo escolhe o que a criança vê, e ela nem percebe.',m:'O ativista mostra como algoritmos decidem o que cada usuário vê, sem que ele perceba.',p:'Lado 2, caminho B',c:'cr'},
 {o:'carr',a:'Nicholas Carr',b:'A Geração Superficial',r:'Sem um adulto por perto, a criança treina o cérebro para a distração.',m:'O escritor mostra como a internet molda o cérebro para a distração constante.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Acesso cada vez mais cedo',d:'A criança pequena ganha a tela antes de aprender a brincar.',a:3,p:'Infância sem pressa',e:[['Agente','o Ministério da Saúde, em parceria com a Sociedade Brasileira de Pediatria'],['Ação','orientar as famílias sobre o tempo de tela por idade'],['Meio','campanhas nas unidades básicas e nas consultas pediátricas'],['Finalidade','que a criança pequena não seja exposta cedo demais'],['Detalhamento','com guias ilustrados distribuídos aos pais']]},
 B:{t:'Adultização e exposição',d:'A criança vira conteúdo e alvo de abusos.',a:4,p:'Rede que protege',e:[['Agente','a Agência Nacional de Proteção de Dados'],['Ação','fiscalizar o cumprimento do ECA Digital pelas plataformas'],['Meio','auditorias e multas às empresas que expõem crianças'],['Finalidade','que a infância deixe de ser conteúdo'],['Detalhamento','com canal de denúncia para as famílias']]},
 C:{t:'Pais sem mediação',d:'Falta aos pais tempo e conhecimento para acompanhar os filhos.',a:5,p:'Pais presentes',e:[['Agente','as escolas'],['Ação','oferecer oficinas de mediação parental'],['Meio','encontros com especialistas em educação digital'],['Finalidade','que os pais saibam acompanhar o uso da rede'],['Detalhamento','com materiais em linguagem simples']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei preveja o controle dos pais, a infância brasileira continua exposta aos interesses do mercado digital.'],
 ['v','De fato, uma menina de oito anos grava vídeos de maquiagem no quarto, conta os seguidores e repete o nome da marca. A família acha graça, e a brincadeira vira trabalho.'],
 ['a','A troca do brinquedo pelo produto já aparecia em “Criança, a Alma do Negócio”, documentário de Estela Renner, pois a publicidade se dirige à criança como a uma pequena consumidora.'],
 ['g','Assim, a empresa lucra, a família se distrai, e a proteção integral termina na porta do quarto.']];
window.TEMA={
 titulo:'Crianças hiperconectadas',selos:['Tema da sala 19','ENEM'],arte:'Pipa presa a um celular, que sobe mais livre a cada etapa',
 frase:'A garantia da <b>proteção integral</b> de <b>crianças</b> diante da <b>hiperconectividade</b> no Brasil',
 fim:'A pipa está no alto',ganhos:{leu:'A pipa saiu do chão',visto:'A pipa subiu mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['Prioridade absoluta, até na rede','A lei chegou às plataformas','Conectados cada vez mais cedo','Pais que não sabem acompanhar','Proteger é dever de todos'],
 numeros:[['71%','das crianças de 3 a 5 anos já usavam a internet em 2024.','Cetic.br, na Agência Brasil, 11/02/2025',1],
  ['55%','dos usuários de internet de 9 a 10 anos tinham celular próprio em 2025.','TIC Kids Online Brasil 2025, Cetic.br',0],
  ['63.214','denúncias de imagens de abuso e exploração sexual infantil chegaram à SaferNet em 2025.','SaferNet, na Agência Brasil, 10/02/2026',1],
  ['37%','dos responsáveis por usuários de 9 a 17 anos usam recursos que limitam com quem eles falam na internet.','TIC Kids Online Brasil 2025, Cetic.br',0]],
 lenteFrase:'A <mark class="m1">garantia</mark> da <b>proteção integral</b> de <mark class="m2">crianças</mark> diante da <b>hiperconectividade</b> no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','Como garantir proteção integral em um mundo conectado.'],['Social','Quem é mais afetado?','Crianças, sobretudo as que usam telas sem supervisão.'],['Emocional','Que valores estão em jogo?','Infância, segurança e saúde mental.']],
 lados:['O Brasil já protege a criança na rede','A infância segue exposta às telas'],
 lado1:'Convenção da ONU: a criança primeiro',mapaImg:'orwell',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
