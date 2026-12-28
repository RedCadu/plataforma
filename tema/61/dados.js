/* Tema 61 · Geração Z no trabalho (UFMS). 
   Caminhos, autores, lados e fechos vêm do mapa mental dele; o parágrafo, do texto para gravar do tema 2.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'engrenagem',a:'Charles Chaplin',b:'Tempos Modernos',r:'A esteira da fábrica virou meta e notificação.',m:'No filme, de 1936, o operário é engolido pelo ritmo da linha de montagem e adoece.',p:'Introdução',c:'br'},
 {o:'sisifo',a:'Albert Camus',b:'O Mito de Sísifo',r:'Trabalhar sem propósito é empurrar a mesma pedra todo dia.',m:'Sísifo empurra uma pedra morro acima para sempre, em um esforço sem sentido.',p:'Introdução',c:'la'},
 {o:'capacete',a:'Constituição Federal',b:'Artigo 7º',r:'A lei já diz que o trabalho não pode adoecer ninguém.',m:'Garante ao trabalhador a redução dos riscos do trabalho, por normas de saúde, higiene e segurança.',p:'Lado 1',c:'gr'},
 {o:'celular',a:'Ricardo Antunes',b:'O Privilégio da Servidão',r:'O jovem se esgota porque o trabalho perdeu a hora de acabar.',m:'O sociólogo mostra, na era digital, metas que crescem quando são cumpridas e o fim do limite entre trabalho e descanso.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'Descanso e férias estão na lei e não chegam a quem vive do aplicativo.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'cristal',a:'Marilena Chauí',b:'O que é Ideologia',r:'O esgotamento passa por normal, e quem reclama passa por fraco.',m:'A filósofa explica como a ideologia faz parecer natural o que foi criado pela sociedade.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Metas e conexão sem pausa',d:'A meta sobe todo mês, e a mensagem chega fora do expediente.',a:3,p:'Trabalho com hora para acabar',e:[['Pede','que metas e cobranças respeitem os limites de jornada e descanso'],['Vantagem','o jovem cresce na carreira sem adoecer']]},
 B:{t:'Propósito que não paga as contas',d:'Sem vaga formal, o jovem troca o sonho por longas jornadas nos aplicativos.',a:4,p:'Direitos fora do papel',e:[['Pede','que a proteção do trabalho alcance também quem vive dos aplicativos'],['Vantagem','o propósito deixa de ser privilégio de quem pode escolher']]},
 C:{t:'O rótulo de “geração de cristal”',d:'Quem pede limite ou apoio é chamado de frágil.',a:5,p:'Respeito entre gerações',e:[['Pede','que o pedido de equilíbrio seja ouvido como direito, e não como fraqueza'],['Vantagem','experiência e renovação convivem na mesma equipe']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei brasileira proteja a saúde do trabalhador, a Geração Z entra no mercado de trabalho sob uma pressão por desempenho sem pausa.'],
 ['v','De fato, as metas sobem a cada mês, e as mensagens da empresa chegam à noite e no fim de semana. Sem estabilidade, o jovem responde a todas, com medo de perder a primeira oportunidade.'],
 ['a','Essa disposição para responder a qualquer hora ilustra a análise de Ricardo Antunes, em “O Privilégio da Servidão”: na era digital, desaparece o limite entre trabalho e descanso, e até a folga do jovem passa a servir à empresa.'],
 ['g','Assim, a busca por propósito dá lugar à corrida por resultado, e o profissional chega ao esgotamento já no primeiro emprego.']];
window.TEMA={
 titulo:'Geração Z no trabalho',selos:['Tema da sala 2','UFMS'],fecho:true,arte:'Bússola entre propósito e desempenho, com a agulha mais perto do equilíbrio a cada etapa',
 frase:'A <b>Geração Z</b> no <b>mercado de trabalho</b>: entre a busca por <b>propósito</b> e a pressão por <b>desempenho</b>',
 fim:'A agulha encontrou o equilíbrio',ganhos:{leu:'A agulha saiu do lugar',visto:'A agulha chegou mais perto'},
 videos:['metade','citou','isso','ademais'],
 textos:['O que a nova geração quer','O rótulo e a realidade','Quando o trabalho adoece','Choque de gerações','As novas regras da saúde mental'],
 numeros:[['45%','da Geração Z no Brasil já adiaram decisões importantes por causa da situação financeira.','Deloitte Brasil, 2026',1],
  ['38%','da Geração Z no Brasil dizem sentir estresse o tempo todo ou quase todo.','Deloitte Brasil, 2026',0],
  ['59%','dos jovens de 18 a 28 anos acham o mercado de trabalho pouco ou nada favorável.','MindMiners, na CartaCapital, 14/04/2026',1],
  ['1 em cada 4','trabalhadores de 25 a 29 anos fica menos de um ano no mesmo emprego.','Ministério do Trabalho, na Folhapress, 26/06/2026',0,'pessoa',1,4]],
 lenteFrase:'A <mark class="m2">Geração Z</mark> no mercado de trabalho: <mark class="m1">entre</mark> a busca por <b>propósito</b> e a pressão por <b>desempenho</b>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “entre” pede os dois lados: propósito e desempenho.'],['Social','Quem é mais afetado?','Jovens no primeiro emprego e quem não pode escolher a vaga.'],['Emocional','Que valores estão em jogo?','Dignidade no trabalho, equilíbrio e respeito entre gerações.']],
 lados:['A saúde mental no trabalho já tem proteção','O mercado ainda cobra desempenho sem limites'],
 lado1:'Constituição: trabalho que não adoece',mapaImg:'engrenagem',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
