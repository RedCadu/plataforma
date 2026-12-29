/* Tema 54 (para casa) · Ciência e política (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'galileu',a:'O julgamento de Galileu',b:'Ciência diante da Inquisição',r:'O poder que teme o conhecimento tenta calar o cientista.',m:'A Igreja obrigou Galileu a negar que a Terra gira em torno do Sol.',p:'Introdução',c:'br',semDe:true},
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'Sem ética, o conhecimento também serve para dominar.',m:'No romance, o governo usa a ciência para fabricar pessoas e mantê-las obedientes.',p:'Introdução',c:'la'},
 {o:'antifumo',a:'Lei Antifumo',b:'Ambientes fechados sem fumo',r:'A ciência provou o dano, e a política mudou a regra.',m:'Proíbe o fumo em ambientes coletivos fechados em todo o país.',p:'Lado 1',c:'gr'},
 {o:'faoro',a:'Raymundo Faoro',b:'Os Donos do Poder',r:'O laudo perde para o amigo do prefeito.',m:'O jurista mostra como um grupo próximo do poder usa o Estado em benefício próprio.',p:'Lado 2, caminho A',c:'br'},
 {o:'chaui',a:'Marilena Chauí',b:'Convite à Filosofia',r:'A decisão tomada no “eu acho” dispensa a pesquisa.',m:'A filósofa separa o senso comum, feito de crenças sem exame, do conhecimento científico.',p:'Lado 2, caminho B',c:'cr'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'A doença do pobre espera porque não dá lucro.',m:'O geógrafo critica a ciência que produz o que interessa ao mercado, e não à humanidade.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Laudo na gaveta',d:'O estudo aponta o risco, mas a obra do amigo é liberada.',a:3,p:'Laudo na mesa',e:[['Pede','que toda decisão pública mostre o estudo em que se apoia'],['Vantagem','o cidadão consegue cobrar quem ignorou o aviso']]},
 B:{t:'O “eu acho” no lugar da pesquisa',d:'O morador vota contra a obra por causa de um boato do grupo.',a:4,p:'Ciência em voz alta',e:[['Pede','que o pesquisador explique o estudo em linguagem simples, no bairro e na escola'],['Vantagem','a população decide com base em prova, e não em boato']]},
 C:{t:'Pesquisa que só segue o lucro',d:'O remédio da doença comum entre os pobres não sai do papel.',a:5,p:'Pergunta de interesse público',e:[['Pede','que o dinheiro público financie a pesquisa de que a população precisa'],['Vantagem','o conhecimento serve a quem mais depende dele']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a ciência ofereça respostas cada vez mais precisas, o poder político ainda escolhe quando o conhecimento influencia as decisões sociais.'],
 ['v','De fato, uma equipe de geólogos entrega ao prefeito o mapa das encostas em risco. O documento recebe carimbo, entra em uma gaveta e só reaparece na televisão, depois do deslizamento.'],
 ['a','O mapa engavetado repete o destino do estudo de Policarpo Quaresma, no romance de Lima Barreto, pois o presidente Floriano recebe o relatório sobre a agricultura do país e não dá atenção a ele.'],
 ['g','Assim, o conhecimento existe, mas só salva vidas quando o governo aceita ouvir uma notícia incômoda.']];
window.TEMA={
 titulo:'Ciência e política',selos:['Tema para casa 54','UFGD'],fecho:true,arte:'Púlpito de discurso torto, que ganha um livro de pesquisa como apoio a cada etapa',
 frase:'<b>Ciência</b> e <b>poder político</b>: como o <b>conhecimento</b> influencia as <b>decisões sociais</b>?',
 fim:'O discurso está bem apoiado',ganhos:{leu:'O primeiro livro entrou na base',visto:'Mais um livro firmou o púlpito'},
 videos:['metade','citou','isso','ademais'],
 textos:['Saber é poder','O clima tem prova, falta ação','A vacina provou a força da ciência'],
 numeros:[['1,2%','do PIB é o investimento do Brasil em pesquisa e inovação. A meta é chegar a 2% até 2034.','O Povo, 10/10/2026',1],
  ['94%','dos entrevistados querem que o governo aumente ou mantenha o investimento em pesquisa.','CGEE, pesquisa de 2023, na Agência FAPESP, 17/05/2024',0],
  ['15%','dos brasileiros avaliam a ciência do país como avançada.','CGEE, pesquisa de 2023, na Agência FAPESP, 17/05/2024',1]],
 lenteFrase:'<b>Ciência</b> e <b>poder político</b>: <mark class="m1">como</mark> o <b>conhecimento</b> influencia as <mark class="m2">decisões sociais</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','O “como” pede a explicação do caminho entre a pesquisa e a decisão.'],['Social','Quem é mais afetado?','A população que depende de decisões públicas bem informadas.'],['Emocional','Que valores estão em jogo?','Verdade, responsabilidade, confiança e bem comum.']],
 lados:['A ciência já inspira leis que protegem a vida','O poder só ouve a ciência quando convém'],
 lado1:'Lei Antifumo: a pesquisa virou regra',mapaImg:'galileu',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
