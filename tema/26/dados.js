/* Tema para casa 26 · Racismo ambiental (Vestibular). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:"carolina",a:"Carolina Maria de Jesus",b:"Quarto de Despejo",r:"As margens da cidade ainda são as primeiras a alagar.",m:"A autora chama a favela de quarto de despejo da cidade.",p:"Introdução",c:"br"},
 {o:"graciliano",a:"Graciliano Ramos",b:"Vidas Secas",r:"O clima extremo ainda castiga quem tem menos.",m:"No romance, a seca expulsa do sertão a família pobre de Fabiano.",p:"Introdução",c:"la"},
 {o:"krenak",a:"Ailton Krenak",b:"Ideias para Adiar o Fim do Mundo",r:"Quem fica fora do clube é o primeiro a sofrer com o clima.",m:"O pensador mostra a humanidade como um clube fechado, que exclui povos inteiros.",p:"Lado 1",c:"gr"},
 {o:"milton",a:"Milton Santos",b:"O Espaço do Cidadão",r:"Sem apoio no lugar onde vive, o morador recomeça sozinho.",m:"O geógrafo mostra a cidadania mutilada de quem vive no território excluído.",p:"Lado 2, caminho A",c:"br"},
 {o:"harvey",a:"David Harvey",b:"Cidades Rebeldes",r:"A cidade investe onde há lucro e deixa a encosta sem obra.",m:"O geógrafo mostra a cidade planejada para o investimento, e não para quem mora nela.",p:"Lado 2, caminho B",c:"cr"},
 {o:"carolina",a:"Carolina Maria de Jesus",b:"Quarto de Despejo",r:"O plano contra enchentes ainda esquece o quarto dos fundos.",m:"A escritora mostra a favela como o cômodo onde a cidade joga o que não quer ver.",p:"Lado 2, caminho C",c:"br"}];
const CAMINHOS={
 A:{t:"Sem seguro",d:"A enchente leva tudo, e não há reserva para recomeçar.",a:3,p:"Proteção primeiro",e:[["Agente","o Ministério das Cidades"],["Ação","priorizar as periferias nas obras de adaptação"],["Meio","saneamento, drenagem e contenção de encostas"],["Finalidade","que quem mais sofre seja protegido"],["Detalhamento","com metas por bairro"]]},
 B:{t:"Moradia precária",d:"A casa na encosta desaba, e a família não tem para onde ir.",a:4,p:"Moradia segura",e:[["Agente","os municípios"],["Ação","realocar as famílias de áreas de risco"],["Meio","programas habitacionais próximos ao trabalho"],["Finalidade","que ninguém more onde a casa pode desabar"],["Detalhamento","com participação dos moradores"]]},
 C:{t:"Esquecidos no plano",d:"A obra de adaptação chega primeiro aos bairros ricos.",a:5,p:"Plano com todos",e:[["Agente","o governo federal"],["Ação","incluir as periferias nos planos climáticos"],["Meio","conselhos com representantes das comunidades"],["Finalidade","que a adaptação não deixe ninguém para trás"],["Detalhamento","com orçamento garantido"]]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a crise climática atinja o país inteiro, a conta do racismo ambiental fica com os moradores negros da periferia, donos de menos recursos para recomeçar.'],
 ['v','De fato, depois da enchente, o bairro nobre recebe a limpeza no dia seguinte. Na beira do córrego, uma família negra perde o colchão e a geladeira e é transferida para longe do trabalho e da escola.'],
 ['a','A mudança forçada repete a dor narrada por Conceição Evaristo, em “Becos da Memória”, na qual os moradores de uma favela são expulsos do único lugar reconhecido por eles como casa.'],
 ['g','Assim, quem menos contribuiu para o desastre paga duas vezes, com os móveis levados pela água e com o endereço apagado do mapa.']];
window.TEMA={
 titulo:"Racismo ambiental",selos:["Tema para casa 26", "Vestibular"],arte:"Guarda-chuva quebrado sobre casinhas da periferia, que ganha um gomo a cada etapa",
 frase:"<b>Racismo ambiental</b>: <b>quem paga a conta</b> da <b>crise climática</b>?",
 fim:"O guarda-chuva cobre todas as casas",ganhos:{leu:"O primeiro gomo entrou no lugar",visto:"Mais um gomo no guarda-chuva"},
 videos:['metade','citou','isso','ademais'],
 textos:["O dano ambiental escolhe a vítima", "A favela sente o clima primeiro"],
 numeros:[["66,58%", "dos moradores de áreas de risco são negros, segundo estudo em 129 cidades brasileiras.", "Habitat para a Humanidade Brasil, na Alma Preta, 13/11/2025", 1],
  ["83,5%", "das famílias que vivem em casas sem banheiro no Brasil são chefiadas por pessoas negras.", "Ipea, dados de 2025, no portal Viva, 21/03/2026", 0],
  ["20,29%", "dos domicílios em áreas de risco de 129 cidades não têm acesso à rede de esgoto.", "Habitat para a Humanidade Brasil, na Alma Preta, 13/11/2025", 1]],
 lenteFrase:"<mark class=\"m2\">Racismo ambiental</mark>: <mark class=\"m1\">quem paga a conta</mark> da <b>crise climática</b>?",
 lentes:[["Cognitivo", "O que a frase pede?", "A pergunta “quem paga a conta” pede ligar a crise do clima à desigualdade."], ["Social", "Quem é mais afetado?", "Populações negras, indígenas e periféricas."], ["Emocional", "Que valores estão em jogo?", "Justiça, dignidade e segurança."]],
 lados:["Os mais pobres estão mais expostos ao risco", "Eles também têm menos condições de se recuperar"],
 lado1:"Ailton Krenak: o clube que exclui",mapaImg:"carolina",
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
