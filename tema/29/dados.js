/* Tema para casa 29 · Lixo eletrônico (ENEM). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:"cortico",a:"Aluísio Azevedo",b:"O Cortiço",r:"O lixo eletrônico também tem endereço: perto dos mais pobres.",m:"No romance, o lixo e a sujeira se acumulam onde vivem os pobres.",p:"Introdução",c:"br"},
 {o:"huxley",a:"Aldous Huxley",b:"Admirável Mundo Novo",r:"O celular é trocado antes mesmo de estragar.",m:"No romance, as pessoas aprendem que é melhor jogar fora do que consertar.",p:"Introdução",c:"la"},
 {o:"arvorelei",a:"Lei de Crimes Ambientais",b:"Punição a quem polui",r:"Abandonar material tóxico já tem punição no Brasil.",m:"A lei pune quem polui ou abandona material tóxico e cobra destino certo para ele.",p:"Lado 1",c:"gr"},
 {o:"globo",a:"Milton Santos",b:"Por uma Outra Globalização",r:"O lançamento dá lucro à empresa, e a sucata fica na periferia.",m:"O geógrafo critica uma globalização que concentra a riqueza e espalha a pobreza.",p:"Lado 2, caminho A",c:"br"},
 {o:"krenak",a:"Ailton Krenak",b:"Ideias para Adiar o Fim do Mundo",r:"Selo verde sem ponto de coleta é só troca de embalagem.",m:"O pensador critica a sustentabilidade usada como propaganda pelas empresas.",p:"Lado 2, caminho B",c:"cr"},
 {o:"dimenstein",a:"Gilberto Dimenstein",b:"O Cidadão de Papel",r:"A empresa deveria receber o aparelho usado, mas a regra fica no papel.",m:"O jornalista mostra leis avançadas que não chegam à vida.",p:"Lado 2, caminho C",c:"br"}];
const CAMINHOS={
 A:{t:"Obsolescência programada",d:"O aparelho é feito para durar pouco, e o conserto sai caro.",a:3,p:"Produto que dura",e:[["Agente", "o Congresso Nacional"], ["Ação", "combater a obsolescência programada"], ["Meio", "lei que exija um tempo mínimo de durabilidade"], ["Finalidade", "que o consumo desacelere"], ["Detalhamento", "com selo de durabilidade nos produtos"]]},
 B:{t:"Coleta distante",d:"Faltam pontos de coleta nas periferias.",a:4,p:"Coleta perto de casa",e:[["Agente", "os municípios"], ["Ação", "ampliar os pontos de coleta"], ["Meio", "ecopontos nas periferias e nas escolas"], ["Finalidade", "que o descarte correto seja fácil"], ["Detalhamento", "com campanhas de divulgação"]]},
 C:{t:"Lei sem fiscalização",d:"Empresas não recolhem os aparelhos usados, como manda a lei.",a:5,p:"Lei cumprida",e:[["Agente", "o Ministério do Meio Ambiente"], ["Ação", "fiscalizar a logística reversa"], ["Meio", "metas obrigatórias de recolhimento"], ["Finalidade", "que as empresas cumpram a lei dos resíduos"], ["Detalhamento", "com multas e relatórios públicos"]]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei já aponte caminhos, o manejo sustentável do lixo eletrônico ainda não alcança a parte mais pobre da sociedade brasileira.'],
 ['v','De fato, um celular trocado antes de quebrar sai do apartamento dentro da sacola comum. O ponto de coleta fica no shopping, do outro lado da cidade, e o aparelho termina no lixão, nas mãos de um catador sem luva.'],
 ['a','O caminho do celular atualiza o percurso do tomate em “Ilha das Flores”, documentário de Jorge Furtado, no qual os restos rejeitados por uma família vão parar com quem não tem dinheiro para escolher.'],
 ['g','Assim, o descarte cômodo de um vira o risco do outro, e o manejo só será sustentável quando a coleta estiver perto de todos.']];
window.TEMA={
 titulo:"Lixo eletrônico",selos:["Tema para casa 29", "ENEM"],arte:"Coletor com celulares velhos espalhados em volta, recolhidos um a um a cada etapa",
 frase:"<b>Caminhos</b> para o <b>manejo sustentável</b> do <b>lixo eletrônico</b> na <b>sociedade brasileira</b>",
 fim:"Todo aparelho encontrou destino",ganhos:{leu:"O primeiro celular foi para o coletor",visto:"Mais um aparelho no coletor"},
 videos:['metade','citou','isso','ademais'],
 textos:["Lixo cresce mais que a reciclagem", "Lei no papel, aparelho na gaveta", "Quase tudo tem o destino errado"],
 numeros:[["Cerca de 7 mil", "pontos de coleta de lixo eletrônico funcionam em 1.500 municípios brasileiros.", "Band, 03/08/2026", 1],
  ["73%", "dos brasileiros ouvidos em uma pesquisa veem a falta de pontos de coleta como o maior obstáculo ao descarte.", "Descarbonize Soluções, no Monitor Mercantil, 18/06/2025", 0],
  ["43%", "dos entrevistados guardam celulares antigos em casa, sobretudo por não saberem onde descartar ou pela distância da coleta.", "Descarbonize Soluções, no Monitor Mercantil, 18/06/2025", 1]],
 lenteFrase:"<mark class=\"m1\">Caminhos</mark> para o <b>manejo sustentável</b> do <b>lixo eletrônico</b> na <mark class=\"m2\">sociedade brasileira</mark>",
 lentes:[["Cognitivo", "O que a frase pede?", "A palavra “caminhos” pede soluções para o descarte, e não só o problema."], ["Social", "Quem é mais afetado?", "Catadores e moradores próximos aos lixões."], ["Emocional", "Que valores estão em jogo?", "Responsabilidade, saúde e consumo consciente."]],
 lados:["O Brasil já tem leis para o lixo eletrônico", "O aparelho velho ainda não encontra destino certo"],
 lado1:"Lei de Crimes Ambientais: quem polui responde",mapaImg:"cortico",
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
