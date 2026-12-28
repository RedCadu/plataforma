/* Tema para casa 30 · Permanência escolar (ENEM). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:"amado",a:"Jorge Amado",b:"Capitães da Areia",r:"Quem deixa a escola cedo ainda fica exposto à rua.",m:"No romance, meninos fora da escola sobrevivem nas ruas de Salvador.",p:"Introdução",c:"br"},
 {o:"carolina",a:"Carolina Maria de Jesus",b:"Quarto de Despejo",r:"Se pouco estudo já abriu um caminho, a escola completa abre muitos.",m:"Com pouco estudo, a autora escreveu um dos livros mais traduzidos do país.",p:"Introdução",c:"la"},
 {o:"escola",a:"Lei de Diretrizes e Bases",b:"Igualdade de permanência",r:"Entrar na escola é um direito, e ficar nela também.",m:"A lei prevê igualdade de condições para o acesso e a permanência na escola.",p:"Lado 1",c:"gr"},
 {o:"jesse",a:"Jessé Souza",b:"A Ralé Brasileira",r:"Ao jovem que abandona a escola falta condição, e não esforço.",m:"O sociólogo mostra que a evasão nasce da falta de condições, e não da falta de esforço.",p:"Lado 2, caminho A",c:"br"},
 {o:"candido",a:"Antonio Candido",b:"O Direito à Literatura",r:"Cultura na sala de aula também é motivo para o aluno ficar.",m:"O crítico defende a cultura como direito, e não como privilégio.",p:"Lado 2, caminho B",c:"cr"},
 {o:"juventude",a:"Estatuto da Juventude",b:"Direito à educação e ao trabalho",r:"O direito de estudar pede uma escola em condições de receber o jovem.",m:"A lei garante ao jovem educação e trabalho, sem que um exclua o outro.",p:"Lado 2, caminho C",c:"br"}];
const CAMINHOS={
 A:{t:"Trabalho precoce",d:"O jovem pobre larga os estudos para ajudar em casa.",a:3,p:"Estudar sem largar o sustento",e:[["Agente", "o Ministério da Educação"], ["Ação", "ampliar as bolsas de permanência"], ["Meio", "auxílio mensal condicionado à frequência"], ["Finalidade", "que o jovem não precise trocar a escola pelo trabalho"], ["Detalhamento", "com prioridade às famílias de baixa renda"]]},
 B:{t:"Escola sem sentido",d:"O currículo não conversa com a vida do aluno.",a:4,p:"Escola com sentido",e:[["Agente", "as redes de ensino"], ["Ação", "ligar o currículo ao projeto de vida"], ["Meio", "itinerários técnicos e projetos práticos"], ["Finalidade", "que o aluno veja sentido em ficar"], ["Detalhamento", "com orientação vocacional"]]},
 C:{t:"Estrutura precária",d:"Prédio ruim, com sala quente e goteira, afasta o estudante.",a:5,p:"Escola digna",e:[["Agente", "os governos estaduais"], ["Ação", "reformar as escolas públicas"], ["Meio", "investimento em estrutura e equipamentos"], ["Finalidade", "que o espaço acolha o estudante"], ["Detalhamento", "com participação do grêmio no planejamento"]]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a permanência escolar seja uma ferramenta de transformação social, a própria escola ainda afasta muitos jovens pobres.'],
 ['v','De fato, em um colégio de periferia, a aula de Química não tem laboratório, o ventilador não funciona, e falta professor. Em agosto, metade das cadeiras está vazia, e a secretaria anota apenas “desistente”.'],
 ['a','As cadeiras vazias dão razão a Darcy Ribeiro, para quem a crise da educação brasileira não é uma crise, e sim um projeto, pois nada no prédio foi pensado para o aluno ficar.'],
 ['g','Assim, a palavra “desistente” culpa o jovem por um abandono começado muito antes, por quem deveria garantir a permanência.']];
window.TEMA={
 titulo:"Permanência escolar",selos:["Tema para casa 30", "ENEM"],arte:"Ponte entre o trabalho e a escola, com uma tábua a mais a cada etapa",
 frase:"A <b>garantia</b> da <b>permanência escolar</b> como <b>ferramenta</b> de <b>transformação social</b>",
 fim:"A ponte chega à escola",ganhos:{leu:"A primeira tábua entrou na ponte",visto:"Mais uma tábua na ponte"},
 videos:['metade','citou','isso','ademais'],
 textos:["O trabalho tira o jovem da escola", "Bolsa ajuda, mas não basta", "A informalidade bate recorde"],
 numeros:[["43%", "dos jovens de 14 a 29 anos que deixaram a escola ou nunca a frequentaram apontam a necessidade de trabalhar.", "PNAD Contínua, do IBGE, no portal Viva, 19/06/2026", 1],
  ["72,8%", "dos jovens de 14 a 29 anos que deixaram a escola ou nunca a frequentaram são pretos ou pardos.", "PNAD Contínua, do IBGE, no portal Viva, 19/06/2026", 0],
  ["61%", "foi a queda do abandono escolar no ensino médio público entre 2022 e 2025.", "MEC, na Agência Gov, 26/06/2026", 1]],
 lenteFrase:"A <mark class=\"m1\">garantia</mark> da <mark class=\"m2\">permanência escolar</mark> como <b>ferramenta</b> de <b>transformação social</b>",
 lentes:[["Cognitivo", "O que a frase pede?", "A palavra “garantia” pede mais do que matrícula: pede condições para ficar."], ["Social", "Quem é mais afetado?", "Jovens pobres do ensino médio, os primeiros a perder a permanência."], ["Emocional", "Que valores estão em jogo?", "Pertencimento, futuro e dignidade."]],
 lados:["Permanecer na escola transforma vidas", "Muitos jovens ainda são empurrados para fora"],
 lado1:"Lei de Diretrizes e Bases: ficar é direito",mapaImg:"amado",
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
