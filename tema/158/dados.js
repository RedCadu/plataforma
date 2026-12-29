/* Tema para casa 67 · Voluntariado (EsPCEx). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'rondon',a:'Marechal Rondon',b:'A missão de Rondon no interior do país',r:'Servir ao país também é proteger quem foi esquecido.',m:'O militar mato-grossense levou o telégrafo ao interior e defendeu os indígenas com o lema “Morrer, se preciso for; matar, nunca”.',p:'Introdução',c:'br',semDe:true},
 {o:'saramago',a:'José Saramago',b:'Ensaio sobre a Cegueira',r:'Espírito público é enxergar a necessidade do outro e agir.',m:'No romance, a única mulher que ainda enxerga guia e protege um grupo de pessoas cegas.',p:'Introdução',c:'la'},
 {o:'constituicao',a:'Lei do Voluntariado',b:'Serviço sem remuneração',r:'A lei já dá nome e regras a quem doa o próprio tempo.',m:'Define o serviço voluntário como atividade não remunerada, com fins cívicos, culturais, educacionais ou de assistência.',p:'Lado 1',c:'gr'},
 {o:'sergio',a:'Sérgio Buarque de Holanda',b:'Raízes do Brasil',r:'O que é de todos acaba tratado como se não fosse de ninguém.',m:'O historiador mostra a dificuldade brasileira de separar o interesse particular do interesse público.',p:'Lado 2, caminho A',c:'br'},
 {o:'bauman',a:'Zygmunt Bauman',b:'Vida para Consumo',r:'A solidariedade vira produto quando serve só para a foto.',m:'O sociólogo descreve uma sociedade em que as pessoas se expõem como mercadoria.',p:'Lado 2, caminho B',c:'cr'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'Quem só consome a cidade deixa de participar dela.',m:'O geógrafo critica um país que formou consumidores no lugar de cidadãos.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Cada um por si',d:'O vizinho limpa a própria calçada e joga o entulho na praça.',a:3,p:'Dever que se aprende cedo',e:[['Pede','que o jovem participe de ações coletivas durante a vida escolar'],['Vantagem','cuidar do que é comum vira hábito']]},
 B:{t:'Ajuda de vitrine',d:'A foto com a cesta básica rende curtidas, e ninguém volta depois.',a:4,p:'Compromisso que continua',e:[['Pede','que o voluntário assuma uma tarefa com dia e horário fixos'],['Vantagem','quem recebe a ajuda pode contar com ela']]},
 C:{t:'Cliente em vez de cidadão',d:'O morador reclama do serviço, mas não vai à reunião do bairro.',a:5,p:'Participar, e não só cobrar',e:[['Pede','que o cidadão ocupe conselhos, associações e mutirões'],['Vantagem','direitos e deveres caminham juntos no bairro']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o voluntariado receba elogios, o espírito público ainda não sustenta, no dia a dia, a cidadania ativa.'],
 ['v','De fato, uma mãe jovem não sabe por qual motivo o filho perde peso. No posto, a consulta dura cinco minutos, e a dúvida só acaba quando uma vizinha treinada ensina a preparar o soro caseiro.'],
 ['a','A vizinha com o soro na mão representa o método da médica Zilda Arns, criadora da Pastoral da Criança, pois a pessoa da própria comunidade aprende, visita e multiplica o cuidado entre as famílias.'],
 ['g','Assim, um gesto simples, repetido por muita gente, salva mais vidas do que um grande discurso sobre solidariedade.']];
window.TEMA={
 titulo:'Voluntariado',selos:['Tema para casa 67','EsPCEx'],fecho:true,arte:'Boia de resgate presa a uma corda, que ganha mais uma mão a cada etapa',
 frase:'O <b>voluntariado</b> e o <b>espírito público</b> como pilares da <b>cidadania ativa</b>',
 fim:'A boia chegou à margem',ganhos:{leu:'Mais uma mão segurou a corda',visto:'A corda ficou mais firme'},
 videos:['metade','citou','isso','ademais'],
 textos:['Pouca gente doa o seu tempo','Quem se associa fortalece o país','Cidadania também é dever'],
 numeros:[['35%','dos brasileiros participam de causas sociais, cerca de 60 milhões de pessoas. É outra pesquisa, diferente da do IBGE, citada no texto 1.','Pesquisa Voluntariado Brasil 2026, no portal VIVA, 07/12/2026',1],
  ['42%','das pessoas que nunca fizeram trabalho voluntário dizem ter interesse em começar.','Pesquisa Voluntariado Brasil 2026, no portal VIVA, 07/12/2026',0],
  ['47 anos','é a idade média de quem atua como voluntário em 2026. Em 2021, era de 43 anos.','Pesquisa Voluntariado Brasil 2026, no portal VIVA, 07/12/2026',1]],
 lenteFrase:'O <b>voluntariado</b> e o <b>espírito público</b> como <mark class="m1">pilares</mark> da <mark class="m2">cidadania ativa</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Pilares” pede que você mostre por que a cidadania cai sem ajuda mútua e sem dever.'],['Social','Quem é mais afetado?','Quem depende de ajuda e a comunidade que precisa de participação.'],['Emocional','Que valores estão em jogo?','Solidariedade, dever e compromisso com o bem comum.']],
 lados:['A lei já reconhece e organiza o voluntariado','O interesse particular ainda vence o bem comum'],
 lado1:'Lei do Voluntariado: servir tem amparo',mapaImg:'rondon',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
