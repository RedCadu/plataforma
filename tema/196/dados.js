/* Tema para casa 75 · felicidade compulsória (UNESP). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'A felicidade obrigatória do romance hoje chega em forma de conselho.',m:'No romance, uma droga chamada soma apaga qualquer tristeza e mantém todos obedientes.',p:'Introdução',c:'br'},
 {o:'vinicius',a:'Vinicius de Moraes',b:'Samba da Bênção',r:'A canção reconhece o valor da tristeza ao lado da alegria.',m:'A canção, feita com Baden Powell, prefere a alegria, mas diz que um samba bonito precisa de um bocado de tristeza.',p:'Introdução',c:'la'},
 {o:'escola',a:'Atenção Psicossocial nas Escolas',b:'Política nacional',r:'A escola já pode ser lugar de escuta, e não só de nota.',m:'A lei leva o cuidado com a saúde mental a alunos, famílias e professores.',p:'Lado 1',c:'gr'},
 {o:'kehl',a:'Maria Rita Kehl',b:'O Tempo e o Cão',r:'A sociedade da euforia não dá tempo para a dor.',m:'A psicanalista mostra uma sociedade acelerada, que aposta na euforia e não tolera a tristeza.',p:'Lado 2, caminho A',c:'br'},
 {o:'dunker',a:'Christian Dunker',b:'Reinvenção da Intimidade',r:'A dor escondida deixa de ser conversa e vira solidão.',m:'O psicanalista defende o sofrimento reconhecido e contado a alguém, em vez de vivido como problema só do indivíduo.',p:'Lado 2, caminho B',c:'cr'},
 {o:'bauman',a:'Zygmunt Bauman',b:'Vida para Consumo',r:'A alegria vendida acaba logo, para que outra seja comprada.',m:'O sociólogo descreve uma sociedade que promete felicidade a cada compra e lucra com a insatisfação.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Tristeza sem tempo',d:'Quem perde alguém ouve logo o conselho de reagir e sorrir.',a:3,p:'Tempo para sentir',e:[['Pede','que a família, a escola e o trabalho respeitem o tempo de quem está triste'],['Vantagem','a pessoa entende a própria dor, em vez de disfarçá-la']]},
 B:{t:'Dor escondida',d:'O jovem diz que está tudo bem e sofre sozinho no quarto.',a:4,p:'Conversa sem disfarce',e:[['Pede','que a tristeza possa ser dita em casa e na escola, sem julgamento'],['Vantagem','quem sofre encontra companhia e, quando precisa, ajuda']]},
 C:{t:'Alegria à venda',d:'A viagem, o curso e o creme prometem a felicidade que falta.',a:5,p:'Felicidade fora da vitrine',e:[['Pede','que a felicidade deixe de ser medida pela compra e pela foto'],['Vantagem','a vida comum, com dias bons e ruins, volta a ter valor']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora se fale mais sobre emoções, a tristeza continua sem lugar em tempos de felicidade compulsória.'],
 ['v','De fato, no trabalho, uma mulher enlutada recebe um cartaz com a frase “sorria, você é capaz” e o convite para a festa da equipe. Ela vai, tira a foto ao lado do bolo, elogia a música e chora no banheiro.'],
 ['a','O choro escondido contraria o “Samba da Bênção”, de Vinicius de Moraes e Baden Powell, no qual a beleza da canção precisa de um bocado de tristeza, pois a dor também faz parte de quem sente.'],
 ['g','Assim, dizer a verdade sobre um dia ruim não é fraqueza, mas a primeira forma de pedir companhia.']];
window.TEMA={
 titulo:'Felicidade compulsória',selos:['Tema para casa 75','UNESP'],fecho:true,arte:'Piano com cinco teclas mudas, que voltam a tocar uma a uma a cada etapa',
 frase:'“<b>Tudo bem não estar bem</b>?”: a <b>tristeza</b> em tempos de <b>felicidade compulsória</b>',
 fim:'Todas as notas voltaram a tocar',ganhos:{leu:'A primeira tecla voltou a tocar',visto:'Mais uma tecla voltou a tocar'},
 videos:['metade','citou','isso','ademais'],
 textos:['Ser feliz virou obrigação','Esconder a tristeza a aumenta','A vida editada nas redes'],
 numeros:[['80%','dos brasileiros entrevistados se declaram felizes.','Ipsos, 16/03/2026',1],
  ['65%','dos entrevistados se sentiam pressionados a encarar as coisas sempre de forma muito positiva nas redes sociais.','Datafolha, no Mais Goiás, 15/09/2022',0],
  ['3 em cada 10','estudantes de 13 a 17 anos dizem sentir tristeza sempre ou na maioria das vezes.','IBGE, PeNSE 2024, na Folha BV, 27/04/2026',1,'pessoa',3]],
 lenteFrase:'“<mark class="m1">Tudo bem</mark> não estar bem?”: a <mark class="m2">tristeza</mark> em tempos de <b>felicidade compulsória</b>',
 lentes:[['Cognitivo','O que a frase pede?','A pergunta pede uma resposta: pode-se estar triste quando todos cobram alegria?'],['Social','Quem é mais afetado?','Jovens comparados nas redes e pessoas em luto, cobradas a sorrir.'],['Emocional','Que valores estão em jogo?','Acolhimento, sinceridade e respeito ao tempo de cada um.']],
 lados:['Falar de tristeza já encontra mais escuta','A alegria obrigatória cala e isola quem sofre'],
 lado1:'Atenção Psicossocial nas Escolas: lugar de escuta',mapaImg:'huxley',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
