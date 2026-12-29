/* Tema para casa 69 · Liderança ética (EsPCEx). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'ulisses',a:'Ulisses e o canto das sereias',b:'O mito de Ulisses, na Odisseia',r:'Líder ético é quem aceita limites antes da tentação.',m:'Ulisses manda que o amarrem ao mastro e que ninguém o solte, mesmo se ele pedir.',p:'Introdução',c:'br',semDe:true},
 {o:'orwell',a:'George Orwell',b:'1984',r:'Quando o poder mente todo dia, ninguém sabe mais em quem confiar.',m:'No romance, o Ministério da Verdade reescreve os fatos para o governo parecer sempre certo.',p:'Introdução',c:'la'},
 {o:'gremio',a:'Lei da Ficha Limpa',b:'Iniciativa popular',r:'O próprio povo levou a exigência de ética para a eleição.',m:'Nascida de um abaixo-assinado, impede a candidatura de condenados por órgão colegiado, em casos como corrupção.',p:'Lado 1',c:'gr'},
 {o:'faoro',a:'Raymundo Faoro',b:'Os Donos do Poder',r:'Quem trata o cargo como bem de família destrói a confiança pública.',m:'O jurista descreve o patrimonialismo, o poder público usado como propriedade particular.',p:'Lado 2, caminho A',c:'br'},
 {o:'cortella',a:'Mario Sergio Cortella',b:'Qual é a Tua Obra?',r:'Quem lidera pergunta se deve, e não só se pode.',m:'O filósofo trata a liderança como escolha e resume a ética em três perguntas: quero, devo, posso?',p:'Lado 2, caminho B',c:'cr'},
 {o:'arendt',a:'Hannah Arendt',b:'Verdade e Política',r:'A mentira oficial protege o líder por um dia e fere a instituição.',m:'A filósofa alerta: quando fatos e mentiras se confundem, as pessoas perdem a noção do real.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Cargo tratado como herança',d:'O chefe emprega o sobrinho e esquece a aprovada no concurso.',a:3,p:'Cargo a serviço de todos',e:[['Pede','que a escolha para cada função siga mérito e regra pública'],['Vantagem','o cidadão vê justiça e volta a acreditar']]},
 B:{t:'Discurso sem exemplo',d:'O diretor cobra pontualidade e chega atrasado toda manhã.',a:4,p:'Exemplo antes da ordem',e:[['Pede','que o líder cumpra primeiro a regra exigida dos outros'],['Vantagem','o respeito nasce da coerência, e não do medo']]},
 C:{t:'Erro escondido',d:'O hospital nega a falha, e a família descobre pelo jornal.',a:5,p:'Verdade, mesmo quando custa',e:[['Pede','que a instituição admita o erro, explique e corrija'],['Vantagem','a transparência reconstrói a confiança perdida']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora existam leis contra o abuso, a crise de confiança nas instituições cresce quando falta uma liderança ética.'],
 ['v','De fato, na fila de um hospital, um diretor passa à frente de todos com um telefonema. O segurança abaixa os olhos, a atendente finge não ver, e um senhor resolve não reclamar.'],
 ['a','O telefonema na fila é uma versão do “Você sabe com quem está falando?”, frase analisada por Roberto DaMatta, em “Carnavais, Malandros e Heróis”, usada para trocar a regra de todos pelo privilégio de alguém.'],
 ['g','Assim, o líder ensina pelo exemplo, e cada furo na fila convence mais uma pessoa de não valer a pena respeitá-la.']];
window.TEMA={
 titulo:'Liderança ética',selos:['Tema para casa 69','EsPCEx'],fecho:true,arte:'Leme de navio sem raios, que ganha um raio a cada etapa',
 frase:'A <b>liderança ética</b> como resposta à <b>crise de confiança</b> nas <b>instituições</b>',
 fim:'O leme tem rumo certo',ganhos:{leu:'O primeiro raio entrou no leme',visto:'O leme ganhou mais um raio'},
 videos:['metade','citou','isso','ademais'],
 textos:['A confiança está em queda','Poder sem ética não convence','A regra existe, falta o exemplo'],
 numeros:[['52%','dos brasileiros dizem não confiar nos partidos políticos.','Datafolha, no portal Acessa, 11/03/2026',1],
  ['63 a 54','é o placar entre a confiança nas relações pessoais e a confiança nas instituições, em uma escala de 0 a 100.','Índice de Confiança Social 2026, no Estado de Minas, 30/07/2026',0],
  ['86 pontos','tem o Corpo de Bombeiros, a instituição mais confiável do país pelo 17º ano seguido.','Índice de Confiança Social 2026, no Estado de Minas, 30/07/2026',1]],
 lenteFrase:'A <b>liderança ética</b> como <mark class="m1">resposta</mark> à <b>crise de confiança</b> nas <mark class="m2">instituições</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Resposta” pede que você mostre como o exemplo de quem lidera reconstrói a confiança.'],['Social','Quem é mais afetado?','Cidadãos que dependem de escolas, hospitais, governos e tribunais.'],['Emocional','Que valores estão em jogo?','Honra, verdade, coerência e senso de dever.']],
 lados:['A lei já barra condenados na eleição','Favor, mau exemplo e mentira afastam o cidadão'],
 lado1:'Ficha Limpa: ética exigida pelo povo',mapaImg:'ulisses',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
