/* Tema 160 · Segurança cibernética (tema para casa 71, EsPCEx). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'cavalo',a:'O Cavalo de Troia',b:'Mitologia grega',r:'O golpe também chega disfarçado de presente ou de aviso do banco.',m:'Os gregos deixam aos troianos um cavalo de madeira com soldados escondidos dentro.',p:'Introdução',c:'br',semDe:true},
 {o:'orwell',a:'George Orwell',b:'1984',r:'Quem controla os dados de um povo ganha poder sobre ele.',m:'No romance, o Partido vigia os cidadãos e altera os registros para manter o poder.',p:'Introdução',c:'la'},
 {o:'dieckmann',a:'Lei Carolina Dieckmann',b:'Invasão de aparelho é crime',r:'A lei já pune quem invade o celular ou o computador alheio.',m:'A lei ganhou o nome da atriz depois do vazamento de fotos pessoais dela.',p:'Lado 1',c:'gr'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A proteção existe no papel e falha na recepção do hospital.',m:'O jornalista denuncia direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho A',c:'br'},
 {o:'freire',a:'Paulo Freire',b:'Pedagogia da Autonomia',r:'Quem aprende a perguntar não entrega a senha ao primeiro pedido.',m:'O educador defende a curiosidade crítica, que pergunta antes de aceitar.',p:'Lado 2, caminho B',c:'cr'},
 {o:'zuboff',a:'Shoshana Zuboff',b:'A Era do Capitalismo de Vigilância',r:'Quem guarda os dados de um país conhece e influencia o seu povo.',m:'A autora mostra que as plataformas transformam a experiência humana em dados à venda.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Serviço público travado',d:'O hospital perde o sistema, e a consulta esperada não acontece.',a:3,p:'Defesa antes do ataque',e:[['Pede','que os órgãos públicos tenham equipe, cópia dos dados e plano de emergência'],['Vantagem','o serviço continua de pé, e o cidadão é atendido']]},
 B:{t:'Golpe que pede a senha',d:'A mensagem imita o banco, tem pressa e pede um código à idosa.',a:4,p:'Desconfiar se aprende',e:[['Pede','que escolas e bancos ensinem a conferir antes de clicar'],['Vantagem','o golpe perde a sua porta de entrada, a confiança da vítima']]},
 C:{t:'Dados longe do país',d:'Rotas, compras e conversas ficam com poucas empresas estrangeiras.',a:5,p:'Tecnologia própria',e:[['Pede','que o país invista em pesquisa, centros de dados e profissionais da área'],['Vantagem','o Brasil decide sobre as próprias informações']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o país já tenha uma lei de proteção de dados, a segurança cibernética ainda é frágil e expõe o cidadão e a soberania nacional.'],
 ['v','De fato, uma senhora instala um aplicativo de lanterna e autoriza o acesso aos contatos e à localização. Na semana seguinte, um golpista liga, sabe o nome do neto dela e pede uma transferência.'],
 ['a','A lanterna curiosa demais ilustra a análise de Sérgio Amadeu da Silveira, em “Tudo sobre Tod@s”, sobre o mercado de dados pessoais, pois a privacidade virou obstáculo para quem lucra com informação.'],
 ['g','Assim, a defesa de um país também começa no celular de cada pessoa, e quem entrega os dados sem perceber entrega um pouco do território.']];
window.TEMA={
 titulo:'Segurança cibernética',selos:['Tema para casa 71','EsPCEx'],fecho:true,arte:'Torre de computadores com portas abertas, trancadas uma a uma a cada etapa',
 frase:'A <b>segurança cibernética</b> como <b>desafio</b> à <b>soberania nacional</b> e à <b>proteção do cidadão</b>',
 fim:'A torre está protegida',ganhos:{leu:'A primeira porta foi trancada',visto:'Mais uma porta foi trancada'},
 videos:['metade','citou','isso','ademais'],
 textos:['A fronteira agora é digital','Dado pessoal também se protege','O ladrão entra pelo celular'],
 numeros:[['10.387','incidentes cibernéticos afetaram órgãos e entidades da administração pública em 2025.','CTIR.Gov, na Folhapress, 23/06/2026',1],
  ['26,3 milhões','de brasileiros com 16 anos ou mais, cerca de 15,8%, disseram ter sofrido fraude financeira on-line.','Fórum Brasileiro de Segurança Pública e Datafolha, maio de 2026',0],
  ['Apenas 8,2%','dos casos de golpes digitais chegam oficialmente ao conhecimento da polícia.','Fórum Brasileiro de Segurança Pública e Datafolha, maio de 2026',1]],
 lenteFrase:'A <b>segurança cibernética</b> como <mark class="m1">desafio</mark> à <b>soberania nacional</b> e à proteção do <mark class="m2">cidadão</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Desafio” pede os obstáculos. E são dois alvos: o país e o cidadão.'],['Social','Quem é mais afetado?','Pacientes da rede pública, idosos e quem tem pouca prática com a tecnologia.'],['Emocional','Que valores estão em jogo?','Confiança, privacidade, segurança e independência do país.']],
 lados:['A lei já pune a invasão de aparelhos','As redes do país e o cidadão seguem expostos'],
 lado1:'Lei Carolina Dieckmann: invadir aparelho é crime',mapaImg:'cavalo',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
