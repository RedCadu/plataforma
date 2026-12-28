/* Tema 40 · direito ao descanso. Caminhos, autores, lados e propostas vêm do mapa mental aprovado pelo professor Cadu.
   O parágrafo e os números foram feitos para esta página (fontes conferidas em 28/12/2026).
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'graciliano',a:'Graciliano Ramos',b:'Vidas Secas',r:'Como Fabiano, quem ganha pouco não é dono do próprio tempo.',m:'No romance, Fabiano trabalha para o patrão e é sempre lesado nas contas.',p:'Introdução',c:'br'},
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'O trabalho sem descanso ainda marca a vida dos mais pobres.',m:'A autora registra a rotina exaustiva de catar papel para sustentar os filhos.',p:'Introdução',c:'la'},
 {o:'rede',a:'Constituição Federal',b:'Direito ao lazer',r:'O tempo livre é uma necessidade, e não um luxo.',m:'A Constituição inclui o lazer entre os direitos sociais.',p:'Lado 1',c:'gr'},
 {o:'foucault',a:'Michel Foucault',b:'Vigiar e Punir',r:'A jornada longa controla o tempo e desgasta o corpo de quem trabalha.',m:'O filósofo mostra como a disciplina controla o tempo e o corpo do trabalhador.',p:'Lado 2, caminho A',c:'br'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'Quem trabalha mais horas sustenta o país e ganha menos.',m:'O sociólogo mostra a classe de trabalhadores precarizados que sustenta o país sem reconhecimento.',p:'Lado 2, caminho B',c:'cr'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'O tempo acelerado tira do trabalhador a chance de estudar.',m:'O geógrafo critica uma globalização que acelera o tempo e aprofunda as desigualdades.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Corpo esgotado',d:'A jornada longa vira dor, doença e afastamento.',a:3,p:'Descanso que protege',e:[['Agente','o Ministério do Trabalho'],['Ação','fiscalizar o cumprimento das folgas e da jornada'],['Meio','auditorias nos setores de comércio e serviços'],['Finalidade','que o corpo do trabalhador seja preservado'],['Detalhamento','com canal de denúncia anônima']]},
 B:{t:'Quem trabalha mais ganha menos',d:'As jornadas mais longas ficam com os salários mais baixos.',a:4,p:'Tempo com salário',e:[['Agente','o Congresso Nacional'],['Ação','garantir a redução da jornada sem corte salarial'],['Meio','a regulamentação, em lei, da emenda do fim da escala 6x1'],['Finalidade','que o descanso não custe renda a quem ganha menos'],['Detalhamento','com transição gradual para as pequenas empresas']]},
 C:{t:'Sem tempo para estudar',d:'Depois da escala, não sobra hora para um curso.',a:5,p:'Tempo para crescer',e:[['Agente','o Ministério da Educação, em parceria com o Sistema S'],['Ação','oferecer cursos em horários compatíveis com a escala'],['Meio','turmas gratuitas noturnas e de fim de semana'],['Finalidade','que o trabalhador possa se qualificar'],['Detalhamento','com bolsa de permanência para os de baixa renda']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a Constituição reconheça o lazer como direito de todos, os trabalhadores de baixa renda continuam sem descanso no Brasil.'],
 ['v','De fato, com o salário curto para o aluguel e o mercado, muitos ocupam a folga com bicos. A diarista aceita uma faxina no domingo, o entregador faz mais uma corrida à noite, e o corpo não para.'],
 ['a','A diarista e o entregador fazem parte da classe desprezada descrita por Jessé Souza, em “A Ralé Brasileira”, pois sustentam o conforto alheio com a própria folga e não recebem reconhecimento.'],
 ['g','Assim, o descanso deixa de ser direito e vira privilégio de quem pode pagar por ele.']];
window.TEMA={
 titulo:'Direito ao descanso',selos:['Tema da sala 4','ENEM'],arte:'Calendário da semana com uma rede de descanso, que ganha folgas a cada etapa',
 frase:'A promoção do <b>direito ao descanso</b> para <b>trabalhadores de baixa renda</b> no Brasil',
 fim:'A semana ganhou descanso',ganhos:{leu:'Uma folga entrou na semana',visto:'Mais uma folga na semana'},
 videos:['metade','citou','isso','ademais'],
 textos:['Descansar é direito humano','O fim da escala 6x1','14,8 milhões na escala 6x1','Jornada longa adoece e paga menos','O que a Constituição já garante'],
 numeros:[['85%','de quem trabalhava na escala 6x1, em junho de 2026, dizia sacrificar saúde e lazer em nome da renda.','Instituto Locomotiva, na IstoÉ, 02/09/2026',1],
  ['Mais de 83%','dos vínculos formais de quem estudou até o ensino médio têm jornada acima de 40 horas semanais.','Ipea, com dados de 2023, na Agência Brasil, 10/02/2026',0],
  ['78%','dos brasileiros ouvidos em junho de 2026 diziam ser difícil descansar de verdade na escala 6x1.','Instituto Locomotiva, na Agência Brasil, 02/09/2026',1],
  ['4,12 milhões','de afastamentos do trabalho por doença foram registrados no Brasil em 2025.','Ministério da Previdência Social, na Band, 27/01/2026',0]],
 lenteFrase:'A <mark class="m1">promoção</mark> do <b>direito ao descanso</b> para <mark class="m2">trabalhadores de baixa renda</mark> no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','“Promoção” pede formas de garantir o descanso de quem trabalha mais e ganha menos.'],['Social','Quem é mais afetado?','Trabalhadores de baixa renda do comércio, dos serviços e da alimentação.'],['Emocional','Que valores estão em jogo?','Saúde, convivência familiar e dignidade.']],
 lados:['O descanso já é direito reconhecido no Brasil','A rotina de quem ganha menos segue exaustiva'],
 lado1:'Constituição: o lazer é direito',mapaImg:'graciliano',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
