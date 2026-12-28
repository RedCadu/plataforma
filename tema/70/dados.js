/* Tema 70 · Combate à desinformação (UFMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Fecho e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'platao',a:'Platão',b:'O Mito da Caverna',r:'A caverna virou bolha, e as sombras chegam pelo algoritmo.',m:'Prisioneiros acorrentados tomam as sombras na parede pela realidade.',p:'Introdução',c:'br'},
 {o:'welles',a:'Orson Welles',b:'A Guerra dos Mundos',r:'O boato agora corre em minutos pelos grupos de mensagem.',m:'Parte dos ouvintes tomou como real uma invasão marciana narrada no rádio.',p:'Introdução',c:'la'},
 {o:'jornal',a:'Lei de Acesso à Informação',b:'Dados públicos ao cidadão',r:'Há fontes oficiais para confirmar o que chega pelo celular.',m:'Obriga os órgãos públicos a divulgar dados e a responder ao cidadão.',p:'Lado 1',c:'gr'},
 {o:'freire',a:'Paulo Freire',b:'Pedagogia da Autonomia',r:'Encaminhar sem questionar é abrir mão da leitura crítica.',m:'O educador defende uma leitura crítica do mundo.',p:'Lado 2, caminho A',c:'br'},
 {o:'sodre',a:'Muniz Sodré',b:'A Sociedade Incivil',r:'Cada bolha cria a própria verdade, e o debate some.',m:'O sociólogo analisa como a lógica das redes enfraquece o debate público.',p:'Lado 2, caminho B',c:'cr'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'A mentira virou negócio e rende cliques, público e dinheiro.',m:'O geógrafo denuncia a tirania da informação e do dinheiro.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Encaminhado com frequência',d:'A mensagem alarmante é repassada sem leitura no grupo da família.',a:3,p:'Ler antes de encaminhar',e:[['Pede','que cada mensagem seja checada antes de ser repassada'],['Vantagem','a corrente da mentira se rompe no primeiro elo']]},
 B:{t:'Presos na bolha',d:'O algoritmo mostra só o que confirma as crenças do usuário.',a:4,p:'Sair da bolha',e:[['Pede','que o leitor busque fontes diferentes das que o algoritmo oferece'],['Vantagem','o debate volta a ter fatos em comum']]},
 C:{t:'A mentira que dá lucro',d:'Vídeo sensacionalista e golpe geram cliques, seguidores e dinheiro.',a:5,p:'Mentira sem lucro',e:[['Pede','que a desinformação deixe de render dinheiro e audiência'],['Vantagem','produzir mentira deixa de compensar']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei facilite a consulta a dados públicos, o hábito de compartilhar sem conferir mantém viva a desinformação no Brasil.'],
 ['v','De fato, uma manchete alarmante chega ao grupo da família no fim da noite. O tio lê o título, concorda, encaminha para outros três grupos e vai dormir. A notícia era falsa.'],
 ['a','A concordância imediata do tio ilustra a crítica feita em entrevista por Muniz Sodré, autor de “A Sociedade Incivil”, a um público disposto a trocar a verdade pela própria satisfação.'],
 ['g','Assim, combater a desinformação exige interromper o gesto automático, com uma educação capaz de ensinar a duvidar também da notícia agradável.']];
window.TEMA={
 titulo:'Desinformação',selos:['Tema da sala 29','UFMS'],fecho:true,arte:'Fileira de peças de dominó com balões de mensagem, que para de cair a cada etapa',
 frase:'<b>Como combater</b> a disseminação de <b>desinformação</b> na <b>sociedade brasileira</b>?',
 fim:'A mentira parou de correr',ganhos:{leu:'Uma peça ficou de pé',visto:'Mais uma peça ficou de pé'},
 videos:['metade','citou','isso','ademais'],
 textos:['Enganar de propósito ou sem querer','Muita gente já acreditou','Difícil separar o falso','A mentira feita por máquina','Plataformas com mais deveres'],
 numeros:[['36%','dos usuários de internet no Brasil dizem checar sempre a veracidade do que recebem em redes ou aplicativos.','Comitê Gestor da Internet, no Correio Braziliense, 20/04/2026',1],
  ['60%','dos usuários de internet se informam todo dia por aplicativos de mensagens.','Comitê Gestor da Internet, no Correio Braziliense, 20/04/2026',0],
  ['40%','da desinformação sobre vacinas no Telegram da América Latina e do Caribe circula no Brasil.','FGV, na Agência Brasil, 17/10/2025',1],
  ['41%','dos usuários de internet de 16 anos ou mais têm contato diário com deepfakes.','Painel TIC, Cetic.br, 2025',0]],
 lenteFrase:'<mark class="m1">Como combater</mark> a <b>disseminação</b> de <b>desinformação</b> na <mark class="m2">sociedade brasileira</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','Caminhos para quebrar a corrente: “como combater” pede solução, e não só crítica.'],['Social','Quem é mais afetado?','Idosos em grupos de família, jovens que se informam por vídeos curtos e vítimas de golpes.'],['Emocional','Que valores estão em jogo?','Responsabilidade, senso crítico e confiança na verdade.']],
 lados:['Nunca foi tão fácil se informar e checar','Compartilhar sem checar virou hábito'],
 lado1:'Lei de Acesso à Informação: fonte para checar',mapaImg:'platao',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
