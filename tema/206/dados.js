/* Tema para casa 86 · Solidariedade e indiferença (UNESP). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'bandeira',a:'Manuel Bandeira',b:'O Bicho',r:'A fome na calçada ainda aparece, e muita gente já não olha.',m:'No poema, o poeta vê um bicho catando comida no lixo e descobre, no último verso, um homem.',p:'Introdução',c:'br'},
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'A multidão olha a vítima na rua, mas nem sempre ajuda.',m:'No romance, as pessoas se juntam em volta de Macabéa atropelada, sem fazer nada por ela.',p:'Introdução',c:'la'},
 {o:'constituicao',a:'Constituição Federal',b:'Objetivos da República',r:'Ser solidário também é um projeto do país.',m:'A Constituição põe a construção de uma sociedade livre, justa e solidária entre os objetivos do Brasil.',p:'Lado 1',c:'gr'},
 {o:'chaui',a:'Marilena Chauí',b:'Convite à Filosofia',r:'De tanto ver a miséria, a pessoa acha normal passar reto.',m:'A filósofa explica a naturalização: o que a sociedade produziu passa a parecer natural.',p:'Lado 2, caminho A',c:'br'},
 {o:'sergio',a:'Sérgio Buarque de Holanda',b:'Raízes do Brasil',r:'O brasileiro abraça quem conhece e esquece o vizinho sem nome.',m:'O historiador descreve o homem cordial, guiado pelos laços de família e de amizade até na vida pública.',p:'Lado 2, caminho B',c:'cr'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'Quem aprende a ver rivais em toda parte desaprende a ajudar.',m:'O geógrafo critica a competitividade, que transforma a convivência em guerra e afasta a compaixão.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Costume de não ver',d:'A pessoa desvia de quem dorme na calçada e segue de olho no celular.',a:3,p:'Parar e olhar',e:[['Pede','que cada um trate o sofrimento do outro como problema, e não como paisagem'],['Vantagem','quem estava invisível volta a ser visto e atendido']]},
 B:{t:'Só os de perto importam',d:'A família ganha ajuda na hora. O desconhecido espera na fila.',a:4,p:'Cuidado com o desconhecido',e:[['Pede','que a ajuda alcance também quem não é parente nem amigo'],['Vantagem','a solidariedade deixa de depender de favor e de amizade']]},
 C:{t:'Cada um por si',d:'Na escola e no trabalho, o colega com dificuldade vira concorrente.',a:5,p:'Ajuda que continua',e:[['Pede','que escolas e bairros mantenham ações de ajuda o ano inteiro'],['Vantagem','o cuidado não some quando a tragédia sai das notícias']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora grandes tragédias ainda despertem solidariedade, a miséria de todos os dias encontra apenas indiferença.'],
 ['v','De fato, na saída de um restaurante, um homem abre os sacos de lixo e separa os restos de comida. Os clientes desviam, uma mulher aperta a bolsa, o segurança se aproxima, e a conversa sobre a sobremesa continua.'],
 ['a','O homem junto ao lixo é o mesmo do poema “O Bicho”, de Manuel Bandeira, no qual o susto maior vem na última linha, pois o animal faminto no pátio era uma pessoa.'],
 ['g','Assim, a indiferença termina quando alguém para, olha e volta a enxergar ali um semelhante.']];
window.TEMA={
 titulo:'Solidariedade e indiferença',selos:['Tema para casa 86','UNESP'],fecho:true,arte:'Pessoa sentada no chão, cercada por cinco bonecos de costas, que se viram para ela a cada etapa',
 frase:'<b>Solidariedade</b> em tempos de <b>indiferença</b>: ainda nos <b>importamos</b> com o <b>outro</b>?',
 fim:'Todos se viraram para ajudar',ganhos:{leu:'O primeiro boneco se virou',visto:'Mais um boneco se virou'},
 videos:['metade','citou','isso','ademais'],
 textos:['A tragédia que uniu o país','Ver tanta dor cansa','Todos olham, e ninguém ajuda'],
 numeros:[['388.855','pessoas viviam em situação de rua no Brasil em maio de 2026.','CadÚnico, na Agência Brasil, 29/05/2026',1],
  ['35%','da população brasileira faz trabalho voluntário.','Pesquisa Voluntariado Brasil 2026, no portal Viva, 07/12/2026',0],
  ['52 pontos','em 100: é a confiança do brasileiro nos “brasileiros em geral”. Na própria família, são 80.','Ipsos-Ipec, no Estado de Minas, 30/07/2026',1],
  ['42%','de quem nunca participou de ação voluntária tem interesse em participar.','Pesquisa Voluntariado Brasil 2026, no portal Viva, 07/12/2026',0]],
 lenteFrase:'<b>Solidariedade</b> em tempos de <b>indiferença</b>: <mark class="m1">ainda nos importamos</mark> com <mark class="m2">o outro</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','“Ainda nos importamos?” pede uma resposta clara, e o “ainda” compara antes e agora.'],['Social','Quem é mais afetado?','Pessoas em situação de rua, idosos sozinhos e vítimas de desastres.'],['Emocional','Que valores estão em jogo?','Empatia, compaixão e responsabilidade pelo outro.']],
 lados:['O brasileiro se mobiliza diante das tragédias','No dia a dia, a dor do outro virou paisagem'],
 lado1:'Constituição: país livre, justo e solidário',mapaImg:'bandeira',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
