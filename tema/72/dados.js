/* Tema para casa 39 · empatia e algoritmos (EsPCEx). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'machado',a:'Machado de Assis',b:'Esaú e Jacó',r:'Pedro e Paulo lembram dois perfis que discordam de tudo.',m:'Os gêmeos do romance brigam desde o ventre da mãe e escolhem lados opostos na política.',p:'Introdução',c:'br'},
 {o:'saramago',a:'José Saramago',b:'Ensaio sobre a Cegueira',r:'Na tela, é fácil não enxergar a pessoa por trás do perfil.',m:'No romance, uma cegueira coletiva revela o egoísmo e a falta de cuidado com o outro.',p:'Introdução',c:'la'},
 {o:'cadeado',a:'Marco Civil da Internet',b:'Respeito à diversidade na rede',r:'A lei já trata a rede como espaço de opiniões diferentes.',m:'A lei coloca a pluralidade e a diversidade entre os fundamentos do uso da internet no Brasil.',p:'Lado 1',c:'gr'},
 {o:'karnal',a:'Leandro Karnal',b:'Todos Contra Todos',r:'É mais fácil ver o ódio no outro do que em si mesmo.',m:'O historiador analisa o ódio do dia a dia e o hábito de sempre culpar o outro.',p:'Lado 2, caminho A',c:'br'},
 {o:'sodre',a:'Muniz Sodré',b:'A Sociedade Incivil',r:'Na rede, o vizinho de opinião diferente vira alvo.',m:'O sociólogo analisa como a lógica das redes enfraquece o debate público.',p:'Lado 2, caminho B',c:'cr'},
 {o:'djamila',a:'Djamila Ribeiro',b:'O que é Lugar de Fala?',r:'Quem já era pouco ouvido é o primeiro a sair da conversa.',m:'A filósofa defende que grupos historicamente silenciados tenham sua voz reconhecida.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Ódio com plateia',d:'O deboche ganha aplauso no grupo, e ninguém pergunta o motivo.',a:3,p:'Conversa antes da resposta',e:[['Pede','que o usuário leia, pergunte e só depois responda a quem pensa diferente'],['Vantagem','a discordância deixa de ser briga e volta a ensinar']]},
 B:{t:'Praça sem regra',d:'O perfil sem rosto escreve o que ninguém diria na praça.',a:4,p:'Respeito também na tela',e:[['Pede','que as regras de convivência da rua valham também na internet'],['Vantagem','o debate volta a ter limite, argumento e respeito']]},
 C:{t:'Vozes caladas',d:'Depois de uma onda de insultos, a estudante apaga o perfil.',a:5,p:'Escuta de quem foi calado',e:[['Pede','que a escola e a família ouçam quem sofre os ataques'],['Vantagem','a empatia deixa de ser discurso e vira atitude']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora as redes aproximem pessoas distantes, os algoritmos e a polarização digital dificultam a convivência social e o exercício da empatia.'],
 ['v','De fato, dois irmãos votam em candidatos diferentes e recebem, cada um na própria tela, apenas vídeos contra o lado do outro. No almoço de domingo, a conversa dura dois minutos, e um deles sai da mesa sem terminar o prato.'],
 ['a','A saída apressada da mesa confirma a análise de Muniz Sodré, autor de “A Sociedade Incivil”, sobre o ódio nas redes, pois a velocidade da tela favorece a raiva, e o afeto precisa de tempo para nascer.'],
 ['g','Assim, o algoritmo ganha mais alguns minutos de atenção, e a família perde a capacidade de ouvir quem pensa diferente.']];
window.TEMA={
 titulo:'Empatia e algoritmos',selos:['Tema para casa 39','EsPCEx'],fecho:true,arte:'Muro de telas entre duas pessoas, que perde um bloco a cada etapa',
 frase:'Os desafios da <b>convivência social</b> e do exercício da <b>empatia</b> na era dos <b>algoritmos</b> e da <b>polarização digital</b>',
 fim:'Os dois se enxergaram',ganhos:{leu:'O primeiro bloco saiu do muro',visto:'Mais um bloco saiu do muro'},
 videos:['metade','citou','isso','ademais'],
 textos:['A bolha esconde quem discorda','A mentira corre mais que a verdade','Rapidez demais, respeito de menos'],
 numeros:[['72%','dos brasileiros hesitam em confiar em quem tem valores, origens ou crenças diferentes das suas.','Edelman Trust Barometer 2026, no portal Viva, 25/03/2026',1],
  ['8.728','denúncias de misoginia na internet foram registradas em 2025. Em 2024, eram 2.686.','SaferNet, na Agência Brasil, fevereiro de 2026',0],
  ['54,4%','dos 2.080 profissionais ouvidos evitam mostrar a opinião política por medo de prejuízo no trabalho.','Heach Recursos Humanos, no portal Viva, 11/09/2026',1]],
 lenteFrase:'Os <mark class="m1">desafios</mark> da <b>convivência social</b> e do exercício da <mark class="m2">empatia</mark> na era dos <b>algoritmos</b> e da <b>polarização digital</b>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “desafios” pede o que atrapalha a convivência e a empatia hoje.'],['Social','Quem é mais afetado?','Famílias e amigos divididos, e grupos que são alvo de ataques.'],['Emocional','Que valores estão em jogo?','Respeito, escuta e tolerância com quem pensa diferente.']],
 lados:['A rede aproxima e abre espaço para ideias diferentes','O ódio, o anonimato e o silêncio afastam as pessoas'],
 lado1:'Marco Civil: a diversidade é regra da rede',mapaImg:'machado',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
