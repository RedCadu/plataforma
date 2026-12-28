/* Tema 19 · Cultura do cancelamento (tema para casa). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'euclides',a:'Euclides da Cunha',b:'Os Sertões',r:'O tribunal da internet também condena sem conhecer.',m:'A obra mostra Canudos condenado pela opinião pública antes de ser conhecido.',p:'Introdução',c:'br'},
 {o:'orwell',a:'George Orwell',b:'1984',r:'O cancelamento repete, todo dia, o ódio coletivo como espetáculo.',m:'No romance, os Dois Minutos de Ódio unem todos contra um inimigo exposto na tela.',p:'Introdução',c:'la'},
 {o:'djamila',a:'Djamila Ribeiro',b:'O que é Lugar de Fala?',r:'Nas redes, quem era silenciado passou a denunciar.',m:'A filósofa defende que grupos historicamente silenciados tenham sua voz reconhecida.',p:'Lado 1',c:'gr'},
 {o:'chimamanda',a:'Chimamanda Ngozi Adichie',b:'O Perigo de uma História Única',r:'Um vídeo de segundos vira a história inteira de alguém.',m:'A escritora mostra que uma única versão sobre alguém apaga a complexidade da pessoa.',p:'Lado 2, caminho A',c:'br'},
 {o:'alienista',a:'Machado de Assis',b:'O Alienista',r:'Sem medida, a punição acaba por alcançar todo mundo.',m:'No conto, um médico interna quase toda a vila, até o próprio critério perder o sentido.',p:'Lado 2, caminho B',c:'cr'},
 {o:'constituicao',a:'Constituição Federal',b:'Liberdade de expressão',r:'Quem se cala por medo da multidão perde um direito.',m:'A Constituição garante a todos a livre manifestação do pensamento.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Sem direito de defesa',d:'A sentença sai em uma hora, antes de alguém ouvir o outro lado.',a:3,p:'Ouvir antes de julgar',e:[['Pede','que a escola ensine ética digital, com debates e estudo de casos reais'],['Vantagem','ninguém é condenado sem ser ouvido']]},
 B:{t:'Punição desproporcional',d:'Uma frase infeliz custa o emprego e a história de uma pessoa.',a:4,p:'Medida justa',e:[['Pede','que as plataformas contenham ataques em massa e abram canais de defesa'],['Vantagem','a punição fica do tamanho do erro']]},
 C:{t:'Medo de falar',d:'O aluno apaga a opinião para não virar o próximo alvo.',a:5,p:'Espaço para discordar',e:[['Pede','que a mídia e a escola valorizem o debate respeitoso'],['Vantagem','a discordância deixa de gerar medo']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora possa dar voz a quem sofreu injustiça, a cultura do cancelamento vira linchamento virtual quando a punição supera o erro.'],
 ['v','De fato, uma professora escreve uma frase infeliz e, antes do fim da manhã, milhares de desconhecidos pedem a demissão dela. À tarde, quem defende a calma também entra na lista dos condenados.'],
 ['a','A lista sem fim lembra “O Alienista”, de Machado de Assis, no qual o médico Simão Bacamarte amplia a definição de loucura até internar a maior parte da vila.'],
 ['g','Assim, um tribunal sem defesa nem medida deixa de fazer justiça, pois ninguém aprende com um erro tratado como sentença perpétua.']];
window.TEMA={
 titulo:'Cultura do cancelamento',selos:['Tema para casa 19','Vestibular'],fecho:true,arte:'Pessoa cercada por cinco celulares apontados, que se abaixam um a um a cada etapa',
 frase:'A <b>cultura do cancelamento</b>: <b>justiça social</b> ou <b>linchamento virtual</b>?',
 fim:'A pessoa pôde ser ouvida',ganhos:{leu:'O primeiro celular se abaixou',visto:'Mais um celular se abaixou'},
 videos:['metade','citou','isso','ademais'],
 textos:['Um erro, uma vida destruída','A praça pública agora é a rede','Atacar na rede não é ativismo'],
 numeros:[['12,7%','dos estudantes de 13 a 17 anos sofreram bullying virtual, segundo a pesquisa de 2024.','IBGE, PeNSE 2024, em O Imparcial, 25/03/2026',1],
  ['32,5%','dos adultos ouvidos em capitais e regiões metropolitanas evitam opinar sobre política nas redes ao menos uma vez por mês, por medo das consequências.','Instituto Sivis, pesquisa de abril de 2026',0],
  ['8.728','denúncias de misoginia na internet chegaram à SaferNet em 2025. Em 2024, foram 2.686.','SaferNet, na Agência Brasil, 10/02/2026',1]],
 lenteFrase:'A <mark class="m2">cultura do cancelamento</mark>: <b>justiça social</b> <mark class="m1">ou</mark> <b>linchamento virtual</b>?',
 lentes:[['Cognitivo','O que a frase pede?','O “ou” com a pergunta pede uma resposta: quando é justiça e quando é linchamento.'],['Social','Quem é mais afetado?','Grupos marginalizados, que ganharam voz, e pessoas expostas nas redes.'],['Emocional','Que valores estão em jogo?','Justiça, direito de defesa e possibilidade de mudar.']],
 lados:['A cobrança pública deu voz a quem era silenciado','A multidão pune sem ouvir e sem medida'],
 lado1:'Djamila Ribeiro: a voz de quem era silenciado',mapaImg:'euclides',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
