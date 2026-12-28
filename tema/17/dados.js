/* Tema 17 · Amizade hoje (tema para casa). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'Muitos vivem cercados de contatos e, como Macabéa, sozinhos.',m:'Macabéa vive na cidade grande sem ninguém que a enxergue de verdade.',p:'Introdução',c:'br'},
 {o:'amado',a:'Jorge Amado',b:'Capitães da Areia',r:'Hoje sobram contatos e faltam vínculos como os do trapiche.',m:'No romance, os meninos do trapiche cuidam uns dos outros como uma família.',p:'Introdução',c:'la'},
 {o:'rede',a:'Constituição Federal',b:'Direito ao lazer',r:'O lazer garantido em lei é também o tempo de estar com os amigos.',m:'A Constituição inclui o lazer entre os direitos sociais.',p:'Lado 1',c:'gr'},
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'Curtida não é companhia: dá para ser visto e continuar só.',m:'No romance, Macabéa anda pela cidade cheia sem que ninguém repare nela.',p:'Lado 2, caminho A',c:'br'},
 {o:'pariser',a:'Eli Pariser',b:'O Filtro Invisível',r:'O pouco tempo livre vai para o feed, e não para o amigo.',m:'O ativista mostra que o algoritmo nos isola entre iguais.',p:'Lado 2, caminho B',c:'cr'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'Quando tudo precisa ser útil, até o amigo vira descartável.',m:'O pensador critica a produtividade que não deixa tempo para a vida.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Conexão rasa',d:'A foto recebe duzentas curtidas, e ninguém pergunta como a pessoa está.',a:3,p:'Encontro presencial',e:[['Agente','as escolas'],['Ação','criar espaços de convivência'],['Meio','projetos coletivos, esportes e grêmios'],['Finalidade','que os vínculos saiam da tela'],['Detalhamento','com atividades no contraturno']]},
 B:{t:'Falta de tempo',d:'O encontro é remarcado tantas vezes que deixa de acontecer.',a:4,p:'Tempo para conviver',e:[['Agente','as empresas'],['Ação','respeitar o tempo livre dos funcionários'],['Meio','jornadas que permitam a convivência'],['Finalidade','que haja tempo para os amigos'],['Detalhamento','com incentivo a atividades em grupo']]},
 C:{t:'Vínculo descartável',d:'Uma discussão no grupo termina em bloqueio, e não em conversa.',a:5,p:'Vínculo que dura',e:[['Agente','as famílias e as escolas'],['Ação','ensinar a cuidar das relações'],['Meio','rodas de conversa sobre amizade e conflitos'],['Finalidade','que a amizade não seja descartável'],['Detalhamento','com mediação de psicólogos escolares']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a amizade seja um apoio essencial, o papel dela no mundo contemporâneo enfraquece com a troca da presença pela conexão.'],
 ['v','De fato, no aniversário, um rapaz recebe duzentas mensagens prontas e agradece a todas com a mesma figurinha. À noite, janta sozinho, com o celular apoiado no copo.'],
 ['a','As duzentas mensagens ao lado de um prato só traduzem a ilusão de companhia criticada por Leandro Karnal, em “O Dilema do Porco-Espinho”, pois a curtida agrada na hora, mas a solidão só diminui com afeto, cuidado e diálogo.'],
 ['g','Assim, sobram contatos e falta o amigo disposto a puxar a outra cadeira.']];
window.TEMA={
 titulo:'Amizade hoje',selos:['Tema para casa 17','Vestibular'],arte:'Mesa de praça com cinco lugares vazios, que recebe um amigo a cada etapa',
 frase:'O <b>papel</b> da <b>amizade</b> no <b>mundo contemporâneo</b>',
 fim:'A mesa está cheia de amigos',ganhos:{leu:'O primeiro amigo chegou à mesa',visto:'Mais um amigo chegou à mesa'},
 videos:['metade','citou','isso','ademais'],
 textos:['Seguidor não é amigo','Bons laços fazem viver mais','A amizade em tempo de telas'],
 numeros:[['1 em cada 6','pessoas no mundo é afetada pela solidão.','Organização Mundial da Saúde, na Opas, 30/06/2025',1,'pessoa',1,6],
  ['88%','dos brasileiros com mais de 18 anos ouvidos acham que as pessoas passam tempo demais nas redes sociais.','Instituto Locomotiva, em O Liberal, 04/12/2026',0],
  ['4,5%','dos estudantes de 13 a 17 anos não tinham amigos próximos em 2024.','IBGE, PeNSE 2024',1]],
 lenteFrase:'O <mark class="m1">papel</mark> da <b>amizade</b> no <mark class="m2">mundo contemporâneo</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Papel” pede a função: o que a amizade faz pela vida das pessoas hoje.'],['Social','Quem é mais afetado?','Jovens hiperconectados e adultos isolados pela rotina.'],['Emocional','Que valores estão em jogo?','Lealdade, escuta e pertencimento.']],
 lados:['A amizade ampara e dá sentido à vida','A tela e a pressa enfraquecem os vínculos'],
 lado1:'Constituição: o lazer protege o tempo do encontro',mapaImg:'clarice',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
