/* Tema 50 · credibilidade da informação e deepfakes (UFGD). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu em 27/12/2026.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'stalin',a:'As fotos apagadas de Stálin',b:'Censura soviética',r:'A mentira que apagava pessoas da foto hoje fabrica rostos e vozes.',m:'O regime soviético retocava fotos oficiais para fazer desaparecer adversários, como Trótski.',p:'Introdução',c:'br',semDe:true},
 {o:'cadeado',a:'Marco Civil da Internet',b:'Remoção por ordem judicial',r:'A vítima de uma montagem já tem um caminho de defesa na lei.',m:'A lei responsabiliza o provedor que descumpre a ordem judicial de remover um conteúdo.',p:'Lado 1',c:'gr'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A proteção da imagem existe na lei, mas não impede o golpe.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho A',c:'la'},
 {o:'karnal',a:'Leandro Karnal',b:'Todos Contra Todos',r:'O ódio nas redes é terreno fértil para a mentira política.',m:'O historiador mostra como o ódio nas redes transforma o outro em inimigo.',p:'Lado 2, caminho B',c:'br'},
 {o:'arendt',a:'Hannah Arendt',b:'Verdade e Política',r:'Quando fato e mentira se misturam, até a prova real perde valor.',m:'A filósofa alerta: quando fatos e mentiras se confundem, as pessoas perdem a capacidade de distinguir o real.',p:'Lado 2, caminho C',c:'cr'}];
const CAMINHOS={
 A:{t:'Golpe perfeito',d:'Rosto e voz falsos enganam famílias e bancos.',a:2,p:'Golpe barrado',e:[['Pede','checagem de identidade nos bancos e alerta às famílias'],['Vantagem','menos vítimas de golpes']]},
 B:{t:'Eleição manipulada',d:'Vídeos sintéticos distorcem o debate político.',a:3,p:'Voto protegido',e:[['Pede','fiscalização rápida da Justiça Eleitoral'],['Vantagem','um debate político limpo']]},
 C:{t:'Dúvida generalizada',d:'Até a prova verdadeira perde valor.',a:4,p:'Olhar crítico',e:[['Pede','educação midiática nas escolas'],['Vantagem','a confiança na informação é recuperada']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o Brasil já proteja por lei a imagem das pessoas, a credibilidade da informação enfraquece com a propagação das deepfakes.'],
 ['v','De fato, em época de eleição, um vídeo falso põe na boca do candidato uma frase nunca dita e corre de celular em celular antes de qualquer desmentido. O eleitor acredita, compartilha e decide com base na fraude.'],
 ['a','Essa pressa para compartilhar confirma a análise de Leandro Karnal, em “Todos contra Todos”, sobre a velocidade do ódio na internet, pois o eleitor espalha sem conferir a acusação contra um candidato visto como inimigo.'],
 ['g','Assim, a mentira encontra a porta aberta pela raiva, e o voto perde a sua base, a informação confiável.']];
window.TEMA={
 titulo:'IA e deepfakes',selos:['Tema da sala 3','UFGD'],fecho:true,arte:'Busto metade cubos, metade rosto liso, que se completa a cada etapa',
 frase:'A <b>credibilidade da informação</b> em tempos de avanço da <b>inteligência artificial</b> e de propagação das <b>deepfakes</b>',
 fim:'O rosto é de verdade',ganhos:{leu:'O rosto começou a se formar',visto:'Mais um pedaço do rosto apareceu'},
 videos:['metade','citou','isso','ademais'],
 textos:['O que é uma deepfake','Dois casos virais por semana','Muitos viram, poucos percebem','A armadilha da confiança','O que o TSE já proíbe'],
 numeros:[['41%','dos usuários de internet com 16 anos ou mais dizem ter contato diário com deepfakes.','Cetic.br, Painel TIC, 2025',1],
  ['36%','dos brasileiros dizem confiar nas notícias, o menor nível desde 2014.','Reuters Institute, Digital News Report, 16/06/2026',0],
  ['126%','foi a alta das fraudes com deepfakes e identidades sintéticas no Brasil em 2025.','Sumsub, no BP Money, 13/12/2025',1],
  ['53,5%','dos brasileiros ouvidos já acreditaram em alguma desinformação.','Instituto Idea, no portal Viva, 10/11/2026',0]],
 lenteFrase:'A <mark class="m1">credibilidade</mark> da <mark class="m2">informação</mark> em tempos de avanço da <b>inteligência artificial</b> e de propagação das <b>deepfakes</b>',
 lentes:[['Cognitivo','O que a frase pede?','Relacionar o avanço da IA à perda de confiança na informação.'],['Social','Quem é mais afetado?','Eleitores, idosos e usuários comuns, alvos de golpes.'],['Emocional','Que valores estão em jogo?','Verdade, confiança e segurança.']],
 lados:['O Brasil já reage às deepfakes','A credibilidade da informação está em crise'],
 lado1:'Marco Civil: defesa para a vítima',mapaImg:'stalin',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
