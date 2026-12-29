/* Tema 53 (para casa) · Globalização cultural (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'oswald',a:'Oswald de Andrade',b:'Manifesto Antropófago',r:'Engolir a cultura de fora só vale para criar a nossa.',m:'O escritor propõe devorar a cultura estrangeira e transformá-la em algo brasileiro.',p:'Introdução',c:'br'},
 {o:'chimamanda',a:'Chimamanda Ngozi Adichie',b:'O Perigo de uma História Única',r:'Quem só vê séries de fora pode achar que a própria rua não rende história.',m:'A escritora conta que, criança, lia livros estrangeiros e só criava personagens brancos.',p:'Introdução',c:'la'},
 {o:'cultura',a:'Constituição Federal',b:'Direitos culturais',r:'Abrir-se ao mundo não apaga o dever de proteger o que é nosso.',m:'A Constituição manda proteger as culturas populares, indígenas e afro-brasileiras.',p:'Lado 1',c:'gr'},
 {o:'nelson',a:'Nelson Rodrigues',b:'À Sombra das Chuteiras Imortais',r:'O jovem ainda acha melhor tudo o que vem de fora.',m:'O cronista chama de “complexo de vira-latas” a inferioridade que o brasileiro assume diante do mundo.',p:'Lado 2, caminho A',c:'br'},
 {o:'sodre',a:'Muniz Sodré',b:'Antropológica do Espelho',r:'A série deixa de ser passatempo e vira modelo de vida.',m:'O pesquisador mostra a mídia como um ambiente que molda costumes e modos de viver.',p:'Lado 2, caminho B',c:'cr'},
 {o:'eclea',a:'Ecléa Bosi',b:'Memória e Sociedade',r:'Sem a história dos avós, sobra ao jovem só a história da tela.',m:'A psicóloga mostra o valor da memória dos velhos, que a sociedade deixa de ouvir.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Vergonha do próprio sotaque',d:'O estudante esconde o jeito de falar para gravar o vídeo.',a:3,p:'Orgulho de casa',e:[['Pede','que a escola e as redes valorizem o sotaque, a música e a festa da região'],['Vantagem','o jovem conversa com o mundo sem se sentir menor']]},
 B:{t:'Vida copiada da série',d:'O baile, o lanche e a gíria seguem o roteiro da tela.',a:4,p:'Tela com olhar crítico',e:[['Pede','que o jovem aprenda a perguntar quem criou aquele modelo e o que ele vende'],['Vantagem','ele escolhe o que adotar, em vez de copiar tudo']]},
 C:{t:'Avô sem ouvinte',d:'A história da família some, e o neto conhece só a do filme.',a:5,p:'Roda de memória',e:[['Pede','que os mais velhos contem sua história na escola e em casa'],['Vantagem','o jovem recebe o mundo sem perder a própria origem']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a globalização cultural amplie o repertório da juventude brasileira, a formação empobrece quando o jovem apenas copia o estrangeiro.'],
 ['v','De fato, uma escola comemora o Halloween com fantasias compradas pela internet, abóboras de plástico e música em inglês. Em agosto, o dia do folclore passa em branco, e poucos alunos sabem contar uma lenda da região.'],
 ['a','A festa importada sem nenhuma mistura fica longe do “Manifesto Antropófago”, de Oswald de Andrade, no qual o brasileiro devora a cultura de fora, digere e cria algo novo e próprio.'],
 ['g','Assim, o contato com o mundo enriquece quem tem raiz e uniformiza quem não conhece a própria história.']];
window.TEMA={
 titulo:'Globalização cultural',selos:['Tema para casa 53','UFGD'],fecho:true,arte:'Disco de vinil partido, que ganha uma fatia a cada etapa',
 frase:'<b>Globalização cultural</b> e seus <b>impactos</b> na <b>formação</b> da <b>juventude brasileira</b>',
 fim:'O disco toca a mistura inteira',ganhos:{leu:'A primeira fatia entrou no disco',visto:'Mais uma fatia no disco'},
 videos:['metade','citou','isso','ademais'],
 textos:['Culturas que se misturam','Três faces da globalização','Raízes ensinadas na escola'],
 numeros:[['90,1%','do público dos cinemas do país em 2025 foi ver filmes estrangeiros.','Ancine, dados de 2025',1],
  ['6,3%','das obras no catálogo das cinco plataformas de vídeo com mais audiência no Brasil são brasileiras.','Ancine, na Agência Gov, 03/12/2025',0],
  ['Só 2','artistas internacionais, BTS e Taylor Swift, aparecem nas 50 músicas mais tocadas no país no primeiro semestre de 2026.','Pro-Música, na Billboard Brasil, 08/07/2026',1]],
 lenteFrase:'<b>Globalização cultural</b> e seus <mark class="m1">impactos</mark> na <b>formação</b> da <mark class="m2">juventude brasileira</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Impactos” pede os efeitos, bons e ruins, sobre quem está crescendo.'],['Social','Quem é mais afetado?','Jovens que formam o gosto e a identidade diante de telas do mundo inteiro.'],['Emocional','Que valores estão em jogo?','Identidade, pertencimento, orgulho e abertura ao outro.']],
 lados:['O contato com o mundo amplia o repertório do jovem','O modelo de fora apaga as raízes do jovem'],
 lado1:'Constituição: a cultura popular é protegida',mapaImg:'oswald',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
