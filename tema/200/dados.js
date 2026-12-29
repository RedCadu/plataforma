/* Tema para casa 79 · empresário de si mesmo (UNESP). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'kafka',a:'Franz Kafka',b:'A Metamorfose',r:'Quem só vale pelo que rende perde a condição de gente.',m:'Gregor Samsa acorda transformado em inseto e, sem poder trabalhar, é desprezado pela família que sustentava.',p:'Introdução',c:'br'},
 {o:'esopo',a:'Esopo',b:'A Cigarra e a Formiga',r:'A lógica do “cada um por si” é antiga e deixa gente no frio.',m:'Na fábula, a formiga trabalha o verão inteiro e nega ajuda à cigarra no inverno.',p:'Introdução',c:'la'},
 {o:'constituicao',a:'Constituição Federal',b:'Livre iniciativa',r:'Empreender é direito, ao lado do valor social do trabalho.',m:'A Constituição reconhece, juntos, os valores sociais do trabalho e da livre iniciativa.',p:'Lado 1',c:'gr'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'O descanso vira culpa quando a pessoa só vale pelo que produz.',m:'O pensador indígena critica um modo de vida que mede tudo pela utilidade.',p:'Lado 2, caminho A',c:'br'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'O fracasso parece falta de esforço, e a desigualdade some da conta.',m:'O sociólogo critica a ideia de mérito que esconde a desigualdade e culpa os mais pobres.',p:'Lado 2, caminho B',c:'cr'},
 {o:'bauman',a:'Zygmunt Bauman',b:'Vida para Consumo',r:'A pessoa se anuncia como produto e trata o amigo como contato.',m:'O sociólogo descreve uma sociedade em que cada um precisa se promover como mercadoria.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Descanso com culpa',d:'A autônoma para por uma hora e sente que perdeu dinheiro.',a:3,p:'Direito de parar',e:[['Pede','que o descanso seja respeitado também por quem trabalha por conta própria'],['Vantagem','a liberdade do horário passa a existir de verdade']]},
 B:{t:'Fracasso solitário',d:'O pequeno negócio fecha, e o dono ouve que faltou vontade.',a:4,p:'Risco dividido',e:[['Pede','que o autônomo tenha proteção na doença, na crise e na velhice'],['Vantagem','cair deixa de ser culpa de uma pessoa só']]},
 C:{t:'Gente como marca',d:'O jantar com amigos vira foto, contato e propaganda.',a:5,p:'Vida fora do mercado',e:[['Pede','que a amizade, o estudo e o lazer não precisem dar lucro'],['Vantagem','a pessoa volta a ser alguém, e não um produto']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a liberdade atraia muita gente, o empresário de si mesmo costuma ser um trabalhador sem folga e sem proteção.'],
 ['v','De fato, uma costureira monta a oficina na garagem e comemora o fim do chefe. Recebe por peça, trabalha doze horas por dia, almoça ao lado da máquina e não pode adoecer.'],
 ['a','A máquina ao lado do prato repete a rotina de “Estou Me Guardando para Quando o Carnaval Chegar”, documentário de Marcelo Gomes, no qual moradores do agreste se orgulham da independência e só param uma semana por ano.'],
 ['g','Assim, o patrão mais exigente passa a morar dentro de casa, e a liberdade prometida custa um pouco da humanidade de quem trabalha.']];
window.TEMA={
 titulo:'Empresário de si',selos:['Tema para casa 79','UNESP'],fecho:true,arte:'Boneco coberto por um código de barras, que perde uma barra a cada etapa',
 frase:'<b>Empresário de si mesmo</b>: entre a <b>liberdade</b> e a <b>perda de humanidade</b>',
 fim:'Gente não tem preço',ganhos:{leu:'A primeira barra sumiu',visto:'Mais uma barra sumiu'},
 videos:['metade','citou','isso','ademais'],
 textos:['A pessoa como empresa','Autonomia sem proteção','O risco ficou com quem trabalha'],
 numeros:[['68%','dos brasileiros de 16 a 24 anos acham melhor trabalhar por conta própria do que ter um emprego convencional.','Datafolha, no SBT News, 21/06/2025',1],
  ['Quase 20 milhões','de empreendedores trabalhavam sem CNPJ no Brasil em 2025.','IBGE, em O Povo, 23/09/2026',0],
  ['Cerca de 37%','dos jovens empreendedores de 18 a 29 anos são os principais responsáveis pelo sustento da família.','Sebrae, no Correio 24 Horas, 30/07/2026',1]],
 lenteFrase:'<mark class="m2">Empresário de si mesmo</mark>: <mark class="m1">entre</mark> a <b>liberdade</b> e a <b>perda de humanidade</b>',
 lentes:[['Cognitivo','O que a frase pede?','“Entre” pede os dois lados: a autonomia de quem trabalha para si e o que ela cobra.'],['Social','Quem é mais afetado?','Autônomos sem proteção e jovens que ouvem que só depende deles.'],['Emocional','Que valores estão em jogo?','Liberdade, dignidade e direito ao descanso.']],
 lados:['Trabalhar para si traz autonomia','Tratar a vida como empresa desumaniza'],
 lado1:'Constituição Federal: empreender com dignidade',mapaImg:'kafka',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
