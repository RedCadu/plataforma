/* Tema 53 · doação de sangue e de órgãos (UFGD). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu em 27/12/2026.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'frankenstein',a:'Mary Shelley',b:'Frankenstein',r:'O medo do corpo misturado à ciência ainda afasta doadores.',m:'Victor monta um ser a partir de partes de corpos e depois o rejeita.',p:'Introdução',c:'br'},
 {o:'sus',a:'Constituição Federal',b:'Direito à saúde',r:'O direito à saúde sustenta o sistema público de transplantes.',m:'A Constituição define a saúde como direito de todos e dever do Estado.',p:'Lado 1',c:'gr'},
 {o:'chaui',a:'Marilena Chauí',b:'Convite à Filosofia',r:'Sem reflexão em família, o senso comum decide pelo doador.',m:'A filósofa mostra a importância da reflexão para superar o senso comum.',p:'Lado 2, caminho A',c:'la'},
 {o:'pariser',a:'Eli Pariser',b:'O Filtro Invisível',r:'Na bolha digital, o boato sobre a doação circula sem resposta.',m:'O ativista mostra como as bolhas digitais reforçam crenças sem contraditório.',p:'Lado 2, caminho B',c:'br'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'Onde cresce o individualismo, falta o doador regular de sangue.',m:'O geógrafo critica uma globalização que produz individualismo e enfraquece a solidariedade.',p:'Lado 2, caminho C',c:'cr'}];
const CAMINHOS={
 A:{t:'Desejo não declarado',d:'A família não sabe o que o parente queria.',a:2,p:'Conversa em vida',e:[['Pede','campanhas para que cada pessoa declare à família o desejo de doar'],['Vantagem','menos recusas no hospital']]},
 B:{t:'Medo e boatos',d:'Mitos sobre a morte encefálica afastam as famílias.',a:3,p:'Informação contra o medo',e:[['Pede','esclarecimento sobre a morte encefálica nas escolas e nas mídias'],['Vantagem','mais confiança no sistema']]},
 C:{t:'Doador eventual',d:'Poucos doam sangue de forma regular.',a:4,p:'Doador fiel',e:[['Pede','programas de fidelização nos hemocentros'],['Vantagem','estoques de sangue estáveis']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o país tenha um sistema público de transplantes, a desinformação ainda impede muitas doações no Brasil.'],
 ['v','De fato, no corredor do hospital, a família recebe a notícia da morte encefálica e ouve o pedido da equipe. Alguém lembra um áudio do celular sobre um suposto paciente acordado depois do diagnóstico, e a resposta é não.'],
 ['a','O boato repetido no corredor é um exemplo do senso comum analisado por Marilena Chauí, em “Convite à Filosofia”, formado por medo do desconhecido e por crenças nunca verificadas.'],
 ['g','Assim, a dúvida silencia a solidariedade, e um órgão capaz de salvar outra vida deixa de chegar a quem espera.']];
window.TEMA={
 titulo:'Doação de sangue e órgãos',selos:['Tema da sala 21','UFGD'],fecho:true,arte:'Coração que se enche a cada etapa, ligado a duas pessoas',
 frase:'A <b>doação de sangue e de órgãos</b> no Brasil: entre a <b>solidariedade</b> e a <b>desinformação</b>',
 fim:'O coração está cheio de vida',ganhos:{leu:'O coração começou a encher',visto:'O coração encheu mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['O que é doar','Recorde de doações, fila cheia','A recusa depende da conversa','Crianças à espera de um órgão','A família decide, a venda é vetada'],
 numeros:[['31 mil','transplantes foram feitos no Brasil em 2025, um recorde.','Ministério da Saúde, na Agência Gov, 07/05/2026',1],
  ['Cerca de 86%','dos transplantes no país são financiados pelo SUS.','Ministério da Saúde, na Agência Gov, 07/05/2026',0],
  ['3,31 milhões','de coletas de doação de sangue foram registradas no Brasil em 2024.','Ministério da Saúde, na Agência Brasil, 12/02/2026',1],
  ['32.587','pedidos para registrar em cartório o desejo de doar órgãos foram feitos desde 2024.','Cartórios de Notas, na Forbes Brasil, 22/09/2026',0]],
 lenteFrase:'A <mark class="m2">doação de sangue e de órgãos</mark> no Brasil: <mark class="m1">entre</mark> a <b>solidariedade</b> e a <b>desinformação</b>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “entre” pede os dois lados: solidariedade e desinformação.'],['Social','Quem é mais afetado?','Pacientes na fila do transplante e quem depende de transfusão.'],['Emocional','Que valores estão em jogo?','Solidariedade, confiança e vida.']],
 lados:['O Brasil tem um sistema de doação forte','A desinformação ainda trava a doação'],
 lado1:'Constituição: saúde para todos',mapaImg:'frankenstein',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
