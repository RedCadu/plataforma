/* Tema para casa 1 · IA e emprego. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'frankenstein',a:'Mary Shelley',b:'Frankenstein',r:'Quem adota a IA também responde por quem perde o emprego.',m:'No romance, Victor cria um ser e depois o abandona, sem responder pelo que fez.',p:'Introdução',c:'br'},
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'A IA promete conforto, mas pode tirar do trabalhador o próprio trabalho.',m:'Na sociedade do romance, o controle não vem do medo, e sim do conforto distribuído em doses.',p:'Introdução',c:'la'},
 {o:'constituicao',a:'Constituição Federal',b:'Direitos sociais',r:'A tecnologia deve servir ao trabalhador, e não o substituir.',m:'A Constituição inclui o trabalho entre os direitos sociais de todos os brasileiros.',p:'Lado 1',c:'gr'},
 {o:'jesse2',a:'Jessé Souza',b:'A Elite do Atraso',r:'Culpar o demitido por falta de esforço esconde a decisão da empresa.',m:'O sociólogo critica o mito da meritocracia, que culpa a pessoa e esquece a estrutura da sociedade.',p:'Lado 2, caminho A',c:'br'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'A IA abre portas para uns e deixa outros sem acesso.',m:'O geógrafo mostra que a técnica e a informação iluminam só algumas áreas e deixam as outras de fora.',p:'Lado 2, caminho B',c:'cr'},
 {o:'carr',a:'Nicholas Carr',b:'A Gaiola de Vidro',r:'Quem entrega tudo à máquina desaprende o próprio ofício.',m:'O escritor mostra que, quanto mais a máquina decide, menos a pessoa exercita a própria capacidade.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Corte de custos',d:'A empresa troca a pessoa pela máquina só para economizar.',a:3,p:'Tecnologia que soma',e:[['Agente','o Ministério do Trabalho'],['Ação','fiscalizar demissões em massa motivadas pela automação'],['Meio','acordos coletivos que prevejam a realocação dos trabalhadores'],['Finalidade','que o ganho de produtividade não vire desemprego'],['Detalhamento','com prazo de transição e oferta de nova função na própria empresa']]},
 B:{t:'Abismo digital',d:'Quem domina a IA avança, e quem não aprendeu a usá-la fica para trás.',a:4,p:'Letramento para todos',e:[['Agente','o Ministério da Educação, em parceria com o Sistema S'],['Ação','oferecer cursos gratuitos de letramento em IA'],['Meio','turmas presenciais e on-line para trabalhadores de áreas expostas'],['Finalidade','que a oportunidade deixe de ser privilégio'],['Detalhamento','com prioridade para quem tem baixa escolaridade']]},
 C:{t:'Trabalho esvaziado',d:'O profissional copia a resposta pronta e deixa de pensar por conta própria.',a:5,p:'Humano no comando',e:[['Agente','as empresas'],['Ação','adotar a IA como apoio às decisões, e não como substituta'],['Meio','protocolos internos que exijam revisão humana'],['Finalidade','que a competência do profissional seja preservada'],['Detalhamento','com treinamento periódico das equipes']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a inteligência artificial aumente a produtividade, o uso dela no trabalho reduz as oportunidades de quem não teve formação digital.'],
 ['v','De fato, no escritório, uma colega com curso e computador em casa termina em uma hora o relatório da semana. Na mesa ao lado, o auxiliar administrativo, sem nunca ter aprendido a ferramenta, vê as tarefas sumirem e, depois, o próprio cargo.'],
 ['a','A distância entre as duas mesas confirma a crítica de Milton Santos, em “Por uma Outra Globalização”, à técnica usada em benefício de poucos, pois a novidade favorece quem já tinha acesso e empurra os outros para a margem.'],
 ['g','Assim, a mesma máquina poupa o tempo de uma e elimina o emprego do outro, porque a produtividade chegou antes da formação.']];
window.TEMA={
 titulo:'IA e emprego',selos:['Tema para casa 1','Vestibular'],arte:'Gangorra com um robô de um lado e uma pessoa do outro, mais equilibrada a cada etapa',
 frase:'Uso da <b>inteligência artificial</b> no <b>trabalho</b>: <b>produtividade</b> ou <b>redução de empregos</b>',
 fim:'A gangorra se equilibrou',ganhos:{leu:'A gangorra saiu do chão',visto:'Os dois lados ficaram mais próximos'},
 videos:['metade','citou','isso','ademais'],
 textos:['Empregos expostos à automação','A IA pode ampliar a desigualdade'],
 numeros:[['41,9%','das indústrias do país com 100 ou mais pessoas ocupadas usavam IA em 2024. Em 2022, eram 16,9%.','IBGE, na Agência Gov, 24/09/2025',1],
  ['Quase 30 milhões','de trabalhadores do país estavam, no terceiro trimestre de 2025, em ocupações com algum grau de exposição à IA generativa.','FGV Ibre, no Jornal de Brasília, 19/04/2026',0],
  ['48%','dos brasileiros que já ouviram falar em IA têm medo de que ela substitua a sua profissão.','Datafolha, no ES Hoje, junho de 2026',1],
  ['79%','dos brasileiros ouvidos acham inadequado usar IA para decidir contratações e demissões.','Datafolha, no ES Hoje, junho de 2026',0]],
 lenteFrase:'Uso da <b>inteligência artificial</b> no <b>trabalho</b>: <b>produtividade</b> <mark class="m1">ou</mark> redução de <mark class="m2">empregos</mark>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “ou” pede as duas pontas: o ganho de produtividade e o risco ao emprego.'],['Social','Quem é mais afetado?','Trabalhadores de áreas administrativas e jurídicas e quem não aprendeu a usar a IA.'],['Emocional','Que valores estão em jogo?','Segurança, valor do trabalho humano e justiça na divisão dos ganhos.']],
 lados:['A IA amplia a produtividade e cria oportunidades','A IA traz risco de desemprego e de desigualdade'],
 lado1:'Constituição: trabalho é direito social',mapaImg:'frankenstein',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
