/* Tema para casa 48 · Ética da biotecnologia (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:"huxley",a:"Aldous Huxley",b:"Admirável Mundo Novo",r:"O bebê feito sob encomenda já não parece só ficção.",m:"No romance, as pessoas são produzidas em laboratório e separadas em castas antes de nascer.",p:"Introdução",c:"br"},
 {o:"frankenstein",a:"Mary Shelley",b:"Frankenstein",r:"Criar sem responder pela criação é o maior erro do cientista.",m:"No romance, o cientista dá vida a uma criatura e foge da responsabilidade por ela.",p:"Introdução",c:"la"},
 {o:"sus",a:"Constituição Federal",b:"Direito à saúde",r:"A terapia gênica já chega a bebês pela rede pública.",m:"A saúde é direito de todos, e o SUS já oferece uma terapia gênica a bebês com atrofia muscular espinhal.",p:"Lado 1",c:"gr"},
 {o:"diniz",a:"Debora Diniz",b:"O que é Deficiência",r:"Tratar toda diferença como defeito é decidir quem merece nascer.",m:"A antropóloga mostra a deficiência como um dos modos de viver, e não como um defeito do corpo.",p:"Lado 2, caminho A",c:"br"},
 {o:"jesse",a:"Jessé Souza",b:"A Ralé Brasileira",r:"A vantagem de classe pode virar vantagem também no corpo.",m:"O sociólogo mostra como as famílias passam vantagens aos filhos e mantêm a desigualdade.",p:"Lado 2, caminho B",c:"cr"},
 {o:"chaui",a:"Marilena Chauí",b:"Convite à Filosofia",r:"Quem paga a pesquisa também influencia as perguntas dela.",m:"A filósofa questiona a ideia de uma ciência neutra, livre de interesses econômicos e políticos.",p:"Lado 2, caminho C",c:"br"}];
const CAMINHOS={
 A:{t:"Filho sob encomenda",d:"O casal monta uma lista com a altura e a cor dos olhos do bebê.",a:3,p:"Curar, não escolher",e:[["Pede","que a técnica trate doenças graves, sem selecionar traços"],["Vantagem","a medicina cuida da vida e respeita a diferença"]]},
 B:{t:"Cura para poucos",d:"O tratamento existe, mas custa mais do que uma casa.",a:4,p:"Avanço ao alcance de todos",e:[["Pede","que a cura descoberta chegue também à rede pública"],["Vantagem","a ciência diminui a desigualdade, em vez de aumentá-la"]]},
 C:{t:"Ciência movida pelo lucro",d:"A empresa anuncia a novidade antes de conhecer os riscos.",a:5,p:"Pergunta antes da pressa",e:[["Pede","que a sociedade participe da decisão sobre cada nova técnica"],["Vantagem","a ciência avança com segurança e responsabilidade"]]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a biotecnologia prometa a cura de doenças graves, os desafios éticos crescem quando a ciência escolhe quem terá acesso ao futuro.'],
 ['v','De fato, duas crianças têm a mesma doença do sangue. A primeira viaja com os pais para um tratamento genético no exterior, e a segunda espera transfusão em um corredor de hospital público.'],
 ['a','A distância entre a viagem e o corredor é o tipo de problema priorizado pelo professor Volnei Garrafa, criador de uma bioética voltada à desigualdade dos países pobres, e não só às escolhas individuais.'],
 ['g','Assim, sem justiça no acesso, a técnica não redefine a humanidade, apenas divide os seres humanos em duas filas.']];
window.TEMA={
 titulo:"Ética da biotecnologia",selos:["Tema para casa 48", "UFGD"],fecho:true,arte:"Muda de árvore dentro de um frasco de laboratório, que ganha um galho a cada etapa",
 frase:"Os <b>desafios éticos</b> da <b>biotecnologia</b>: <b>limites da ciência</b> ou <b>redefinição da humanidade</b>?",
 fim:"A árvore cresceu com cuidado",ganhos:{leu:"O primeiro galho nasceu no frasco",visto:"A árvore ganhou mais um galho"},
 videos:['metade','citou','isso','ademais'],
 textos:["A tesoura que corta o DNA", "Bebês editados, cientista preso", "A lei brasileira traça o limite"],
 numeros:[["R$ 7 milhões", "é o custo médio da dose única de uma terapia gênica já oferecida pelo SUS a bebês com atrofia muscular espinhal.", "Agência Gov, 16/05/2025", 1],
  ["64", "pacientes, em todo o mundo, haviam recebido o Casgevy, terapia gênica usada na anemia falciforme, até o fim de 2025.", "Vertex, no SpaceMoney, 16/10/2026", 0],
  ["62.997", "ciclos de fertilização in vitro foram feitos no Brasil em 2025.", "Anvisa, na Tribuna do Sertão, 16/07/2026", 1]],
 lenteFrase:"Os <mark class=\"m1\">desafios éticos</mark> da <b>biotecnologia</b>: <b>limites da ciência</b> ou redefinição da <mark class=\"m2\">humanidade</mark>?",
 lentes:[["Cognitivo", "O que a frase pede?", "“Desafios éticos” pede dilemas: até onde a ciência pode ir."], ["Social", "Quem é mais afetado?", "Pacientes sem acesso, pessoas com deficiência e futuras gerações."], ["Emocional", "Que valores estão em jogo?", "Dignidade, responsabilidade, prudência e respeito à diferença."]],
 lados:["A biotecnologia cura e já chega ao SUS", "Sem limite, a cura vira seleção e privilégio"],
 lado1:"Constituição Federal: saúde é direito de todos",mapaImg:"huxley",
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
