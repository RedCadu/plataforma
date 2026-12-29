/* Tema para casa 45 · Memória histórica (EsPCEx). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:"garcia",a:"Gabriel García Márquez",b:"Cem Anos de Solidão",r:"Um povo sem memória também esquece quem é.",m:"No romance, uma peste apaga a memória de Macondo, e os moradores põem etiquetas nas coisas para não esquecer.",p:"Introdução",c:"br"},
 {o:"orwell",a:"George Orwell",b:"1984",r:"Quem apaga o passado passa a controlar o presente.",m:"No romance, o Partido reescreve os registros do passado para controlar o presente.",p:"Introdução",c:"la"},
 {o:"cesto",a:"Lei da História Afro-Brasileira e Indígena",b:"Ensino obrigatório na escola",r:"A escola já tem o dever de contar a história de todos os povos.",m:"Torna obrigatório o ensino da história e da cultura afro-brasileira e indígena nas escolas.",p:"Lado 1",c:"gr"},
 {o:"darcy",a:"Darcy Ribeiro",b:"O Povo Brasileiro",r:"A nação de muitas origens não cabe em uma história de um lado só.",m:"O antropólogo mostra o povo brasileiro nascido do encontro, muitas vezes violento, de indígenas, africanos e portugueses.",p:"Lado 2, caminho A",c:"br"},
 {o:"dimenstein",a:"Gilberto Dimenstein",b:"O Cidadão de Papel",r:"Onde não há museu, o direito à memória não sai do papel.",m:"O jornalista mostra direitos garantidos na lei e negados na vida real.",p:"Lado 2, caminho B",c:"cr"},
 {o:"eclea",a:"Ecléa Bosi",b:"Memória e Sociedade",r:"Cada avô sem ouvinte leva embora um pedaço da história do país.",m:"A psicóloga ouviu pessoas idosas de São Paulo e mostrou o valor da lembrança delas para a história.",p:"Lado 2, caminho C",c:"br"}];
const CAMINHOS={
 A:{t:"História pela metade",d:"A festa da escola mostra o enfeite e cala a história do povo.",a:3,p:"A história de todos",e:[["Pede","que a escola conte a história dos povos que formaram o país"],["Vantagem","o jovem se reconhece na nação e aprende a respeitá-la"]]},
 B:{t:"Museu longe de casa",d:"O aluno da cidade pequena só conhece museu por foto.",a:4,p:"Memória perto de casa",e:[["Pede","que cada cidade cuide de um lugar para guardar a própria história"],["Vantagem","o cidadão passa a proteger o patrimônio que conhece"]]},
 C:{t:"Avós sem ouvintes",d:"O avô viveu a história, mas ninguém da casa pergunta nada.",a:5,p:"Avós na sala de aula",e:[["Pede","que os estudantes gravem e guardem os relatos dos mais velhos"],["Vantagem","a experiência de uma geração vira lição de civismo para a outra"]]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o país tenha museus e datas cívicas, a memória histórica ainda é contada pela metade na construção da identidade nacional.'],
 ['v','De fato, em uma visita guiada, os alunos admiram a louça e os lustres da fazenda de café. A senzala, nos fundos, serve de depósito, e o guia passa por ela sem parar.'],
 ['a','A porta ignorada no fundo da fazenda ilustra a crítica de Lilia Schwarcz, em “Sobre o Autoritarismo Brasileiro”, ao mito do país pacífico e acolhedor, pois a versão bonita esconde a herança da escravidão.'],
 ['g','Assim, uma nação só se reconhece por inteiro quando abre também a porta dos fundos.']];
window.TEMA={
 titulo:"Memória histórica",selos:["Tema para casa 45", "EsPCEx"],fecho:true,arte:"Vaso de cerâmica quebrado, que ganha um caco de volta a cada etapa",
 frase:"O <b>papel</b> da <b>memória histórica</b> na construção da <b>identidade nacional</b>",
 fim:"O vaso está inteiro de novo",ganhos:{leu:"O primeiro caco voltou ao lugar",visto:"Mais um caco no lugar"},
 videos:['metade','citou','isso','ademais'],
 textos:["Lembrar é escolher o que fica", "O fogo levou parte da história", "Patrimônio vai além dos prédios"],
 numeros:[["31,4%", "da população do país vivia em municípios sem museu.", "IBGE, na Agência Brasil, 01/12/2023", 1],
  ["46,8%", "dos alunos do 3º ano do ensino médio reconhecem que a maioria ou todos os professores tratam das desigualdades raciais em aula.", "Afro-Cebrap, com dados do Saeb 2023, na Agência Brasil, 26/05/2026", 0],
  ["4,1 mil", "museus estão no Cadastro Nacional de Museus, com outros 536 Pontos de Memória.", "Ibram, no Brasil 61, 07/10/2026", 1]],
 lenteFrase:"O <mark class=\"m1\">papel</mark> da <b>memória histórica</b> na <b>construção</b> da <mark class=\"m2\">identidade nacional</mark>",
 lentes:[["Cognitivo", "O que a frase pede?", "“Papel” pede a função da memória: para que ela serve em uma nação."], ["Social", "Quem é mais afetado?", "Povos indígenas, população negra e moradores de cidades sem museu."], ["Emocional", "Que valores estão em jogo?", "Pertencimento, respeito, amor à pátria e responsabilidade com o passado."]],
 lados:["A memória une o povo e já está na escola", "Parte da história ainda fica de fora"],
 lado1:"Lei da História Afro-Brasileira e Indígena: todos contam",mapaImg:"garcia",
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
