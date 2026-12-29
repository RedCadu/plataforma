/* Tema para casa 90 · IA na medicina (FAMEMA). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'alienista',a:'Machado de Assis',b:'O Alienista',r:'Certeza demais no consultório também faz vítimas.',m:'No conto, o médico Simão Bacamarte confia cegamente na própria teoria e interna quase toda a vila.',p:'Introdução',c:'br'},
 {o:'ela',a:'Spike Jonze',b:'Ela',r:'A máquina conversa tão bem que parece entender quem sofre.',m:'No filme, o protagonista se apaixona por uma inteligência artificial de voz humana.',p:'Introdução',c:'la'},
 {o:'lgpd',a:'Lei Geral de Proteção de Dados',b:'Dado de saúde protegido',r:'A tecnologia pode ajudar o médico sem expor o paciente.',m:'A lei trata a informação de saúde como dado sensível, com proteção reforçada.',p:'Lado 1',c:'gr'},
 {o:'nicolelis',a:'Miguel Nicolelis',b:'O Verdadeiro Criador de Tudo',r:'A máquina sugere, mas quem entende o paciente é o médico.',m:'O neurocientista brasileiro defende que nenhuma máquina é capaz de superar o cérebro humano.',p:'Lado 2, caminho A',c:'br'},
 {o:'zuboff',a:'Shoshana Zuboff',b:'A Era do Capitalismo de Vigilância',r:'O prontuário colado no chat pode virar matéria-prima de empresa.',m:'A autora mostra que as empresas de tecnologia transformam a experiência humana em dados à venda.',p:'Lado 2, caminho B',c:'cr'},
 {o:'darcy',a:'Darcy Ribeiro',b:'O Povo Brasileiro',r:'Um modelo treinado lá fora não conhece todos os Brasis.',m:'O antropólogo descreve um povo formado por muitas origens e muitos modos de viver.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Erro com cara de certeza',d:'A resposta sai bem escrita e ignora a alergia da paciente.',a:3,p:'Médico confere tudo',e:[['Pede','que toda sugestão da máquina seja conferida pelo médico antes da receita'],['Vantagem','o paciente ganha a rapidez da ferramenta sem pagar pelo erro dela']]},
 B:{t:'Prontuário no chat',d:'O médico cola o exame com nome e doença em um site aberto.',a:4,p:'Nome fora da conversa',e:[['Pede','que o hospital use sistemas próprios, sem dados que identifiquem o paciente'],['Vantagem','o sigilo da consulta continua valendo na tela']]},
 C:{t:'Paciente fora do padrão',d:'O modelo aprende com dados de fora e erra com quem vive aqui.',a:5,p:'Teste com gente daqui',e:[['Pede','que a ferramenta seja testada com pacientes brasileiros antes do uso'],['Vantagem','a tecnologia atende bem do hospital grande ao posto da aldeia']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora os modelos de linguagem tragam benefícios ao médico, há riscos aos pacientes quando a máquina ocupa o lugar da conversa.'],
 ['v','De fato, em uma consulta, a médica digita os sintomas e lê na tela a resposta pronta. O texto está certo, mas ela não levanta os olhos e não percebe o medo da paciente ao ouvir a palavra tumor.'],
 ['a','O medo não percebido confirma a preocupação do médico e escritor Moacyr Scliar com o profissional atento ao computador, pois quem trata só a doença deixa de ouvir o doente.'],
 ['g','Assim, a máquina pode sugerir o nome do problema, mas a coragem para enfrentá-lo ainda depende de uma voz humana.']];
window.TEMA={
 titulo:'IA na medicina',selos:['Tema para casa 90','FAMEMA'],fecho:true,arte:'Ficha médica com cinco linhas borradas, conferidas uma a uma a cada etapa',
 frase:'<b>Uso de modelos de linguagem</b> de grande escala pelos <b>médicos</b>: entre os <b>benefícios</b> e os <b>riscos</b> aos <b>pacientes</b>',
 fim:'O médico conferiu tudo',ganhos:{leu:'A primeira linha foi conferida',visto:'Mais uma linha conferida'},
 videos:['metade','citou','isso','ademais'],
 textos:['Menos papelada, mais consulta','Bem escrito também pode errar'],
 numeros:[['78%','dos médicos ouvidos já usam inteligência artificial na prática profissional.','Afya e Conexa, em O Imparcial, 24/06/2026',1],
  ['63%','dos médicos ouvidos já encontraram e corrigiram erros da inteligência artificial antes de usá-la no atendimento.','Afya e Conexa, em O Imparcial, 24/06/2026',0],
  ['18%','dos estabelecimentos de saúde do país usavam inteligência artificial em 2025.','TIC Saúde, na Agência Brasil, 12/05/2026',1]],
 lenteFrase:'<b>Uso de modelos de linguagem</b> de grande escala pelos médicos: <mark class="m1">entre</mark> os <b>benefícios</b> e os <b>riscos</b> aos <mark class="m2">pacientes</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Entre” pede os dois lados: o ganho para o atendimento e o perigo para o doente.'],['Social','Quem é mais afetado?','Pacientes com doenças graves e quem depende de um plantão lotado.'],['Emocional','Que valores estão em jogo?','Confiança, sigilo e cuidado humano.']],
 lados:['A ferramenta poupa tempo e ajuda a explicar a doença','Sem conferência, o erro chega ao paciente'],
 lado1:'LGPD: dado de saúde tem proteção',mapaImg:'alienista',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
