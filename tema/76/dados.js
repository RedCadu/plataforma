/* Tema para casa 43 · sentido de comunidade (EsPCEx). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'becos',a:'Conceição Evaristo',b:'Becos da Memória',r:'Quando a favela é derrubada, a vida em comum vai junto.',m:'O romance guarda as histórias de uma favela em remoção e os laços entre os moradores.',p:'Introdução',c:'br'},
 {o:'ubuntu',a:'Ubuntu',b:'Filosofia africana',r:'“Eu sou porque nós somos” responde ao “cada um por si”.',m:'A palavra, de povos do sul da África, resume a ideia de que ninguém se faz pessoa sozinho.',p:'Introdução',c:'la',semDe:true},
 {o:'constituicao',a:'Constituição Federal',b:'Sociedade solidária',r:'A solidariedade já é um objetivo do país.',m:'A Constituição põe entre os objetivos da República uma sociedade livre, justa e solidária.',p:'Lado 1',c:'gr'},
 {o:'dunker',a:'Christian Dunker',b:'Mal-estar, Sofrimento e Sintoma',r:'O muro protege a casa e afasta o vizinho.',m:'O psicanalista usa o condomínio como imagem de um Brasil que troca o convívio por muros e regulamentos.',p:'Lado 2, caminho A',c:'br'},
 {o:'sergio',a:'Sérgio Buarque de Holanda',b:'Raízes do Brasil',r:'Onde cada um manda no seu, falta quem coopere.',m:'O historiador mostra como o culto à personalidade dificultou a cooperação duradoura no país.',p:'Lado 2, caminho B',c:'cr'},
 {o:'bispo',a:'Nêgo Bispo',b:'A Terra Dá, a Terra Quer',r:'Quem faz a festa junto cria laço. Quem só compra o ingresso, não.',m:'O pensador quilombola diferencia trocar objetos de compartilhar gestos e afetos.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Vida atrás do muro',d:'Os vizinhos reclamam do jornal no tapete e não batem à porta.',a:3,p:'Porta aberta ao vizinho',e:[['Pede','que o prédio e a rua voltem a ter encontro e ajuda'],['Vantagem','alguém percebe quando o morador ao lado precisa']]},
 B:{t:'Cada um no seu',d:'Todos querem a praça limpa, e ninguém aparece no mutirão.',a:4,p:'Tarefa dividida',e:[['Pede','que cada morador assuma uma parte do cuidado com o bairro'],['Vantagem','o que é de todos passa a ter quem cuide']]},
 C:{t:'Festa que virou ingresso',d:'A festa feita pela rua inteira agora tem pulseira e camarote.',a:5,p:'Festa feita junto',e:[['Pede','que o bairro recupere festas, hortas e mutirões'],['Vantagem','quem era público volta a ser comunidade']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a vida em grupo continue necessária, a era hiperindividualista enfraquece o pertencimento coletivo e o sentido de comunidade.'],
 ['v','De fato, em um prédio de quarenta apartamentos, uma moradora sobe a escada com o braço engessado e quatro sacolas. Três vizinhos passam por ela, dois com fones de ouvido, e nenhum sabe o nome dela.'],
 ['a','A escada sem ajuda é o contrário do bairro rural estudado por Antonio Candido, em “Os Parceiros do Rio Bonito”, no qual o mutirão reunia os vizinhos para o trabalho e terminava em festa.'],
 ['g','Assim, morar perto deixa de ser sinônimo de viver junto, e cada porta fechada custa um pouco da segurança de todos.']];
window.TEMA={
 titulo:'Sentido de comunidade',selos:['Tema para casa 43','EsPCEx'],fecho:true,arte:'Colcha de retalhos cheia de buracos, que ganha um retalho a cada etapa',
 frase:'O conceito de <b>pertencimento coletivo</b> e o <b>desafio</b> de resgatar o <b>sentido de comunidade</b> na era <b>hiperindividualista</b>',
 fim:'A colcha está inteira',ganhos:{leu:'O primeiro retalho foi costurado',visto:'Mais um retalho na colcha'},
 videos:['metade','citou','isso','ademais'],
 textos:['Cada um joga boliche sozinho','A solidão já é caso de saúde','Mais livres e mais sós'],
 numeros:[['55 pontos','é a confiança do brasileiro nos vizinhos. Na própria família, ela chega a 80.','Índice de Confiança Social, Ipsos-Ipec, no Estado de Minas, 30/07/2026',1],
  ['35%','dos brasileiros fazem trabalho voluntário. Entre quem nunca fez, 52% apontam a falta de tempo como o principal obstáculo.','Pesquisa Voluntariado Brasil 2026, no portal Viva, 07/12/2026',0],
  ['8,8%','dos trabalhadores ocupados eram associados a sindicatos em 2025. Em 2012, eram 16,1%.','IBGE, em O Hoje, 23/09/2026',1]],
 lenteFrase:'O conceito de <b>pertencimento coletivo</b> e o <mark class="m1">desafio de resgatar</mark> o <mark class="m2">sentido de comunidade</mark> na era <b>hiperindividualista</b>',
 lentes:[['Cognitivo','O que a frase pede?','“Desafio de resgatar” pede o que se perdeu e o que impede a volta do convívio.'],['Social','Quem é mais afetado?','Idosos que vivem sós, jovens sem grupo e moradores que não se conhecem.'],['Emocional','Que valores estão em jogo?','Solidariedade, cooperação e sentimento de fazer parte.']],
 lados:['O brasileiro ainda se junta quando alguém precisa','O muro, o “cada um por si” e o consumo separam'],
 lado1:'Constituição: a meta é ser solidário',mapaImg:'becos',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
