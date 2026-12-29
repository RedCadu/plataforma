/* Tema para casa 76 · segurança a qualquer custo (UNESP). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'alienista',a:'Machado de Assis',b:'O Alienista',r:'Em nome do bem de todos, prende-se quase a cidade inteira.',m:'No conto, o médico Simão Bacamarte interna na Casa Verde quase todos os moradores de Itaguaí.',p:'Introdução',c:'br'},
 {o:'orwell',a:'George Orwell',b:'1984',r:'Sob vigilância total, ninguém está protegido de quem vigia.',m:'No romance, o Grande Irmão vigia cada passo dos cidadãos para controlar o que pensam.',p:'Introdução',c:'la'},
 {o:'constituicao',a:'Constituição Federal',b:'Segurança como direito',r:'A segurança já é direito, ao lado da liberdade.',m:'A Constituição garante, ao mesmo tempo, a segurança, a liberdade e a igualdade.',p:'Lado 1',c:'gr'},
 {o:'chimamanda',a:'Chimamanda Ngozi Adichie',b:'O Perigo de uma História Única',r:'Um só retrato transforma o jovem negro em suspeito.',m:'A escritora mostra como uma única história repetida cria estereótipos e rouba a dignidade.',p:'Lado 2, caminho A',c:'br'},
 {o:'caldeira',a:'Teresa Caldeira',b:'Cidade de Muros',r:'O medo ergue muros e separa quem mora na mesma cidade.',m:'A antropóloga mostra como o medo do crime encheu São Paulo de muros e aumentou a segregação.',p:'Lado 2, caminho B',c:'cr'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A punição chega aonde a escola e o lazer não chegaram.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Inocente sob suspeita',d:'A câmera confunde um rosto, e o trabalhador vai para a delegacia.',a:3,p:'Justiça antes da pressa',e:[['Pede','que nenhuma pessoa seja detida só pela aparência ou pelo aviso de uma máquina'],['Vantagem','a segurança protege também quem costuma virar suspeito']]},
 B:{t:'Cidade de muros',d:'A família se tranca no condomínio, e a rua fica vazia.',a:4,p:'Rua ocupada',e:[['Pede','que praças e ruas tenham luz, movimento e convivência'],['Vantagem','a cidade fica mais segura com gente fora dos muros']]},
 C:{t:'Punição sem prevenção',d:'O bairro recebe viatura, mas espera por escola e quadra.',a:5,p:'Proteção que começa cedo',e:[['Pede','que a escola e o lazer cheguem ao bairro antes da viatura'],['Vantagem','menos jovens ficam expostos ao crime']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a segurança seja um direito, o medo leva a sociedade a aceitar qualquer esforço e a pagar caro por ele.'],
 ['v','De fato, em um bairro sem policiamento, um grupo armado promete proteger o comércio. No primeiro mês, os assaltos diminuem. No segundo, o dono da padaria descobre a taxa obrigatória, o gás mais caro e a proibição de reclamar.'],
 ['a','A taxa cobrada do padeiro repete a história contada por Bruno Paes Manso, em “A República das Milícias”, pois o morador aceita a proteção por falta de alternativa e fica preso a ela.'],
 ['g','Assim, a segurança comprada com liberdade não elimina o medo, apenas muda o endereço dele.']];
window.TEMA={
 titulo:'Segurança a qualquer custo',selos:['Tema para casa 76','UNESP'],fecho:true,arte:'Praça cercada de grades, em que uma grade vira banco a cada etapa',
 frase:'Para se ter <b>segurança</b>, <b>vale</b> <b>qualquer esforço</b>?',
 fim:'A praça é segura e aberta',ganhos:{leu:'A primeira grade virou banco',visto:'Mais uma grade virou banco'},
 videos:['metade','citou','isso','ademais'],
 textos:['Vigiado sem saber por quem','A câmera também erra','O medo muda a rotina'],
 numeros:[['57%','dos brasileiros mudaram de comportamento em 12 meses por medo da violência.','Datafolha e Fórum de Segurança, na Alma Preta, 11/05/2026',1],
  ['1.280','foragidos foram presos em seis meses com ajuda do reconhecimento facial em São Paulo.','Prefeitura de São Paulo, na IstoÉ, 18/06/2025',0],
  ['23','pessoas foram levadas a delegacias por erro desse mesmo sistema, no mesmo período.','Prefeitura de São Paulo, na IstoÉ, 18/06/2025',1]],
 lenteFrase:'Para se ter <b>segurança</b>, <mark class="m1">vale</mark> <mark class="m2">qualquer esforço</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','“Vale” pede uma resposta: até onde ir para ter segurança, e qual é o limite?'],['Social','Quem é mais afetado?','Quem mora na periferia e quem costuma ser visto como suspeito.'],['Emocional','Que valores estão em jogo?','Proteção, liberdade e justiça.']],
 lados:['A segurança é um direito de todos','O medo sem limite pune inocentes e divide a cidade'],
 lado1:'Constituição Federal: segurança com liberdade',mapaImg:'alienista',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
