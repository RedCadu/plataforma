/* Tema 191 · Tirania da produtividade (tema para casa 68, UNESP). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'diabo',a:'David Frankel',b:'O Diabo Veste Prada',r:'Viver ocupado dá status, e a vida pessoal fica para depois.',m:'No filme, Andy atende a chefe a qualquer hora e se afasta do namorado e dos amigos.',p:'Introdução',c:'br'},
 {o:'engrenagem',a:'Charles Chaplin',b:'Tempos Modernos',r:'A esteira da fábrica agora cabe no bolso e não para no domingo.',m:'No filme, o operário é engolido pelo ritmo da linha de montagem e adoece.',p:'Introdução',c:'la'},
 {o:'rede',a:'Constituição Federal',b:'Direito ao lazer',r:'O descanso não é preguiça: é direito de quem trabalha.',m:'A Constituição inclui o lazer entre os direitos sociais.',p:'Lado 1',c:'gr'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'Até a folga precisa render para parecer que valeu a pena.',m:'O pensador indígena critica a ideia de que a vida precisa ter sempre uma utilidade.',p:'Lado 2, caminho A',c:'br'},
 {o:'celular',a:'Ricardo Antunes',b:'O Privilégio da Servidão',r:'O celular leva a empresa para dentro do tempo livre.',m:'O sociólogo mostra que a era digital apaga o limite entre trabalho e descanso.',p:'Lado 2, caminho B',c:'cr'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'Para o mais pobre, a exaustão não é estilo de vida: é imposição.',m:'O sociólogo descreve uma classe explorada no trabalho pesado e culpada pela própria pobreza.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Folga que precisa render',d:'A corrida no parque vira meta, gráfico e postagem.',a:3,p:'Descanso sem prova',e:[['Pede','que o tempo livre não precise gerar resultado nem postagem'],['Vantagem','a pessoa descansa de verdade e não apenas recarrega para produzir']]},
 B:{t:'Trabalho sem hora para acabar',d:'A mensagem da chefia chega no jantar e espera resposta.',a:4,p:'Hora de desligar',e:[['Pede','que as empresas respeitem o fim do expediente'],['Vantagem','a casa volta a ser lugar de descanso e de convívio']]},
 C:{t:'Cansaço sem escolha',d:'A diarista cruza a cidade, limpa a casa alheia e ainda cuida da sua.',a:5,p:'Folga para todos',e:[['Pede','que a jornada e o salário permitam descansar'],['Vantagem','o tempo livre deixa de ser privilégio']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a tecnologia prometa poupar esforço, a tirania da produtividade invade o tempo livre e transforma a exaustão em estilo de vida.'],
 ['v','De fato, um rapaz ouve aulas na academia, responde ao chefe na fila do mercado e mede o próprio sono em um aplicativo. No sábado, sem tarefa nenhuma, sente culpa e abre o computador.'],
 ['a','A culpa de sábado inverte a preguiça de “Macunaíma”, de Mário de Andrade, herói confuso em uma São Paulo na qual homens e máquinas trocam de lugar, pois o rapaz também passou a funcionar por comando.'],
 ['g','Assim, a hora livre vira mais uma meta, e o descanso perde justamente o melhor, a falta de utilidade.']];
window.TEMA={
 titulo:'Tirania da produtividade',selos:['Tema para casa 68','UNESP'],fecho:true,arte:'Travesseiro coberto de bilhetes de tarefa, que saem um a um a cada etapa',
 frase:'A <b>tirania da produtividade</b> e o <b>tempo livre reconfigurado</b>: a <b>exaustão</b> tornou-se o novo <b>estilo de vida</b> da sociedade contemporânea?',
 fim:'O descanso voltou',ganhos:{leu:'O primeiro bilhete saiu',visto:'Mais um bilhete saiu do travesseiro'},
 videos:['metade','citou','isso','ademais'],
 textos:['Chefe e empregado de si mesmo','O trabalho que adoece','Até o descanso virou cobrança'],
 numeros:[['45 horas','por semana é a jornada média de quem trabalha por conta própria no Brasil, a maior do país.','IBGE, na Folha de Pernambuco, 14/05/2026',1],
  ['20,2%','dos adultos das capitais brasileiras dormem menos de seis horas por noite.','Vigitel, no Portal Afya, 06/02/2026',0],
  ['4.880','auxílios-doença por burnout foram registrados no Brasil em 2024. Em 2021, eram 823.','Ministério da Previdência Social, na Folhapress, 12/01/2026',1]],
 lenteFrase:'A <b>tirania da produtividade</b> e o <b>tempo livre reconfigurado</b>: a <mark class="m1">exaustão tornou-se</mark> o novo <b>estilo de vida</b> da <mark class="m2">sociedade contemporânea</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','A frase termina em pergunta. Responda se a exaustão virou estilo de vida e prove.'],['Social','Quem é mais afetado?','Quem trabalha conectado até na folga e quem faz dois turnos sem escolha.'],['Emocional','Que valores estão em jogo?','Descanso, saúde, culpa por parar e direito ao próprio tempo.']],
 lados:['A lei reconhece o lazer como direito de todos','A produtividade ocupou até o tempo livre'],
 lado1:'Direito ao lazer: descanso garantido na Constituição',mapaImg:'diabo',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
