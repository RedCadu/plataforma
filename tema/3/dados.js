/* Tema para casa 3 · Geração Z e trabalho. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'amado',a:'Jorge Amado',b:'Capitães da Areia',r:'O jovem ainda reage a quem não o escuta, agora dentro da empresa.',m:'Os meninos do trapiche criam as próprias regras em um mundo que não os escuta.',p:'Introdução',c:'br'},
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'A nova geração recusa a função fixa e sem sentido.',m:'No romance, cada pessoa já nasce destinada a uma função na sociedade.',p:'Introdução',c:'la'},
 {o:'capacete',a:'Constituição Federal',b:'Artigo 7º',r:'Querer tempo para viver não é preguiça, é direito.',m:'A Constituição limita a jornada de trabalho. Em 2026, uma emenda acabou com a escala 6x1 e reduziu as horas semanais.',p:'Lado 1',c:'gr'},
 {o:'krenak',a:'Ailton Krenak',b:'Futuro Ancestral',r:'A crítica de quem tem experiência também constrói a carreira do jovem.',m:'O pensador defende que o futuro se constrói aprendendo com os mais velhos, em uma troca entre gerações.',p:'Lado 2, caminho A',c:'br'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'Largar o emprego sem sentido é escolha de quem pode esperar outro.',m:'O sociólogo mostra que nem todo jovem tem as mesmas condições de escolher onde trabalhar.',p:'Lado 2, caminho B',c:'cr'},
 {o:'candido',a:'Antonio Candido',b:'O Direito à Literatura',r:'Quem aprende a lidar com o outro também aprende a ouvir o veterano.',m:'O crítico defende uma formação ampla, que ajuda a lidar com a complexidade e com o outro.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Pouca tolerância à crítica',d:'O relatório volta corrigido, e o jovem recebe o retorno como ofensa.',a:3,p:'Retorno que forma',e:[['Agente','as empresas'],['Ação','criar uma cultura de feedback respeitoso'],['Meio','treinamento de lideranças em comunicação'],['Finalidade','que a crítica se transforme em crescimento'],['Detalhamento','com encontros periódicos entre gestor e jovem']]},
 B:{t:'Pressa na carreira',d:'O jovem quer a promoção antes de aprender a função.',a:4,p:'Carreira com etapas',e:[['Agente','os setores de recursos humanos'],['Ação','apresentar planos de carreira claros'],['Meio','trilhas de desenvolvimento desde a contratação'],['Finalidade','que a pressa dê lugar a um projeto'],['Detalhamento','com metas e prazos combinados']]},
 C:{t:'Experiência desperdiçada',d:'Sem diálogo na equipe, o saber dos mais velhos se perde.',a:5,p:'Mentoria entre gerações',e:[['Agente','as empresas, com apoio do Ministério do Trabalho'],['Ação','implantar programas de mentoria'],['Meio','duplas entre profissionais experientes e iniciantes'],['Finalidade','que a experiência não se perca'],['Detalhamento','com reconhecimento aos mentores']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora as empresas já revejam horários e hierarquias, a Geração Z também precisa se adaptar ao tempo do mercado de trabalho.'],
 ['v','De fato, um jovem entra no primeiro emprego em março, espera a promoção para junho e pede demissão em agosto, logo depois de ouvir a primeira crítica do gestor.'],
 ['a','A saída antes do aprendizado contraria a lição de Mario Sergio Cortella, em “Por que Fazemos o que Fazemos?”, sobre o valor do esforço, pois até o trabalho desejado exige muitas tarefas pouco agradáveis.'],
 ['g','Assim, a adaptação depende dos dois lados, com a empresa disposta a ouvir e o jovem disposto a permanecer até aprender.']];
window.TEMA={
 titulo:'Geração Z e trabalho',selos:['Tema para casa 3','Vestibular'],arte:'Duas engrenagens afastadas, uma grande e uma pequena, que chegam mais perto a cada etapa',
 frase:'<b>Geração Z</b> e <b>mercado de trabalho</b>: <b>quem se adapta a quem?</b>',
 fim:'As engrenagens giram juntas',ganhos:{leu:'A engrenagem pequena se moveu',visto:'Os dentes chegaram mais perto'},
 videos:['metade','citou','isso','ademais'],
 textos:['Jovens que cobram propósito','A difícil porta de entrada'],
 numeros:[['59%','dos jovens da Geração Z no Brasil esperam orientação e apoio dos gestores. Só 46% dizem receber.','Deloitte, em A Gazeta, 13/10/2026',1],
  ['69%','dos brasileiros de 14 a 29 anos ouvidos querem um emprego formal, com carteira assinada.','Demà e Nexus, na Band, 08/12/2025',0],
  ['38,2%','dos trabalhadores de 18 a 24 anos ficam menos de um ano no mesmo emprego.','Ministério do Trabalho, no ES Hoje, 26/06/2026',1],
  ['708 mil','jovens trabalhavam como aprendizes no Brasil no início de 2026.','Ministério do Trabalho, no ES Hoje, 26/06/2026',0]],
 lenteFrase:'<mark class="m2">Geração Z</mark> e <b>mercado de trabalho</b>: <mark class="m1">quem se adapta a quem?</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Quem se adapta a quem?” pede uma resposta: o que muda na empresa e o que muda no jovem.'],['Social','Quem é mais afetado?','Jovens no primeiro emprego e gestores de gerações anteriores.'],['Emocional','Que valores estão em jogo?','Propósito, saúde mental, experiência e respeito mútuo.']],
 lados:['O mercado precisa se adaptar à nova geração','O jovem também precisa se adaptar'],
 lado1:'Constituição: jornada com limite',mapaImg:'amado',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
