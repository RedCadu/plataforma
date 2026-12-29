/* Tema para casa 23 · Diálogo e satisfação (Vestibular). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'Muita gente conversa o dia inteiro e não se escuta.',m:'Macabéa e Olímpico conversam sem se entender: falar não é dialogar.',p:'Introdução',c:'br'},
 {o:'orwell',a:'George Orwell',b:'1984',r:'Hoje sobram palavras, e falta escuta.',m:'A novilíngua reduz as palavras para reduzir o pensamento: sem palavras, não há diálogo.',p:'Introdução',c:'la'},
 {o:'chimamanda',a:'Chimamanda Ngozi Adichie',b:'O Perigo de uma História Única',r:'Ouvir a história do outro desfaz o rótulo e aproxima.',m:'A escritora mostra que ouvir muitas histórias evita estereótipos.',p:'Lado 1',c:'gr'},
 {o:'pariser',a:'Eli Pariser',b:'O Filtro Invisível',r:'Quem só ouve iguais perde o costume de conversar.',m:'O ativista mostra a bolha criada pelos algoritmos, que isola cada grupo.',p:'Lado 2, caminho A',c:'br'},
 {o:'chaui',a:'Marilena Chauí',b:'O que é Ideologia',r:'Quem se acha dono da verdade publica e não pergunta.',m:'A filósofa mostra como um grupo apresenta a própria ideia como verdade de todos.',p:'Lado 2, caminho B',c:'cr'},
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'Quem vê a pergunta como ameaça encerra a conversa.',m:'Macabéa pergunta, Olímpico se irrita, e ela segue sem conversar de verdade com ninguém.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Bolhas',d:'Depois da briga, um silencia o outro no grupo da família.',a:3,p:'Fora da bolha',e:[['Agente','as escolas'],['Ação','promover debates entre opiniões diferentes'],['Meio','rodas de conversa mediadas'],['Finalidade','que o diferente deixe de ser inimigo'],['Detalhamento','com regras de escuta respeitosa']]},
 B:{t:'Monólogo digital',d:'Muitos postam, poucos perguntam, e quase ninguém responde.',a:4,p:'Conversa presencial',e:[['Agente','as famílias'],['Ação','criar momentos de conversa sem tela'],['Meio','refeições e encontros sem celular'],['Finalidade','que a palavra volte a ser trocada'],['Detalhamento','com rotina semanal']]},
 C:{t:'Medo de mudar',d:'Trocar de opinião parece derrota, e discordar vira ofensa.',a:5,p:'Abertura para mudar',e:[['Agente','a mídia'],['Ação','valorizar o debate respeitoso'],['Meio','programas que mostrem o diálogo entre opostos'],['Finalidade','que mudar de ideia não seja derrota'],['Detalhamento','com especialistas em mediação']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o diálogo traga satisfação pessoal, a troca verdadeira se torna rara em um tempo de muitas falas e pouca escuta.'],
 ['v','De fato, em uma mesa de lanchonete, quatro amigos falam ao mesmo tempo, cada um sobre o próprio vídeo. Um deles conta a perda do emprego, e o assunto muda antes do fim da frase.'],
 ['a','A notícia sem resposta repete uma cena de “Vidas Secas”, de Graciliano Ramos, na qual a família de Fabiano conversa em casa com frases soltas, sem ninguém prestar atenção às palavras do outro.'],
 ['g','Assim, o amigo volta para casa ainda mais só, pois a satisfação do diálogo não está em falar, e sim em ser ouvido.']];
window.TEMA={
 titulo:'Diálogo e satisfação',selos:['Tema para casa 23','Vestibular'],arte:'Dois balões de conversa distantes, que se aproximam a cada etapa',
 frase:'O <b>diálogo</b> e a <b>satisfação pessoal</b>',
 fim:'Os balões se encaixaram',ganhos:{leu:'Os balões começaram a se virar',visto:'Os balões estão mais perto'},
 videos:['metade','citou','isso','ademais'],
 textos:['Ser ouvido faz a pessoa crescer','Falar sem atacar'],
 numeros:[['1 em cada 6','pessoas no mundo é afetada pela solidão.','Organização Mundial da Saúde, 30/06/2025',1,'pessoa',1,6],
  ['52,7%','dos brasileiros já romperam ou reduziram o convívio com amigos ou familiares por divergência política.','Instituto Informa, no Mais Goiás, 19/07/2026',0],
  ['56%','dos entrevistados têm receio de falar de política em grupos de aplicativos de mensagens.','InternetLab e Rede Conhecimento Social, no Metrópoles, 15/12/2025',1]],
 lenteFrase:'O <mark class="m1">diálogo</mark> e a <b>satisfação</b> <mark class="m2">pessoal</mark>',
 lentes:[['Cognitivo','O que a frase pede?','O “e” une as duas partes: mostre como o diálogo leva ao bem-estar de cada pessoa.'],['Social','Quem é mais afetado?','Famílias, jovens e grupos divididos pela polarização.'],['Emocional','Que valores estão em jogo?','Empatia, escuta e felicidade.']],
 lados:['O diálogo aproxima e traz satisfação','A bolha, a tela e o medo afastam as pessoas da conversa'],
 lado1:'Chimamanda: ouvir muitas histórias',mapaImg:'clarice',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
