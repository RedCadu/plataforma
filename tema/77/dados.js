/* Tema para casa 44 · IA e relações humanas (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:"ela",a:"Spike Jonze",b:"Ela",r:"A voz sempre gentil da máquina ocupa o lugar das pessoas.",m:"No filme, um homem solitário se apaixona por um sistema de inteligência artificial.",p:"Introdução",c:"br"},
 {o:"pigmaliao",a:"Pigmalião",b:"O mito de Pigmalião",r:"O amigo virtual sob medida lembra a estátua, feita para agradar.",m:"Na mitologia grega, o escultor despreza as mulheres reais e se apaixona pela estátua criada por ele.",p:"Introdução",c:"la",semDe:true},
 {o:"lgpd",a:"Lei Geral de Proteção de Dados",b:"Controle dos dados pessoais",r:"A lei já protege a pessoa também quando ela conversa com um robô.",m:"A lei dá a cada pessoa o direito de saber como os seus dados são usados e de pedir a exclusão deles.",p:"Lado 1",c:"gr"},
 {o:"dunker",a:"Christian Dunker",b:"Reinvenção da Intimidade",r:"A conversa sem risco alivia a solidão, mas não cria intimidade.",m:"O psicanalista analisa como a vida digital mudou o modo de criar vínculos.",p:"Lado 2, caminho A",c:"br"},
 {o:"zuboff",a:"Shoshana Zuboff",b:"A Era do Capitalismo de Vigilância",r:"O segredo contado ao robô vira informação nas mãos da empresa.",m:"A pesquisadora mostra que as plataformas usam a vida das pessoas como matéria-prima para lucrar.",p:"Lado 2, caminho B",c:"cr"},
 {o:"freire",a:"Paulo Freire",b:"Pedagogia da Autonomia",r:"A máquina que sempre concorda não ensina a ouvir o diferente.",m:"O educador defende que ensinar exige saber escutar e respeitar quem pensa diferente.",p:"Lado 2, caminho C",c:"br"}];
const CAMINHOS={
 A:{t:"Amizade sem conflito",d:"O robô concorda com tudo, e o pedido de desculpas fica para depois.",a:3,p:"Conversa frente a frente",e:[["Pede","que a família e a escola ensinem o jovem a resolver conflitos pessoalmente"],["Vantagem","a tecnologia ajuda, mas não substitui o amigo"]]},
 B:{t:"Segredo que vira dado",d:"O desabafo da madrugada fica guardado no servidor de uma empresa.",a:4,p:"Confiança com regra",e:[["Pede","que as empresas digam, com clareza, o que guardam de cada conversa"],["Vantagem","a pessoa decide o que contar e a quem contar"]]},
 C:{t:"Diálogo sem discordância",d:"Quem só recebe elogio da máquina estranha a primeira crítica.",a:5,p:"Aprender a discordar",e:[["Pede","que a escola crie rodas de debate, com espaço para ouvir o outro"],["Vantagem","o estudante aprende a conviver com opiniões diferentes"]]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a inteligência artificial responda a qualquer hora, a presença dela empobrece a construção das relações humanas contemporâneas.'],
 ['v','De fato, depois do fim do namoro, uma adolescente conta tudo a um programa de conversa. A resposta chega em segundos, educada e sem falha, e a melhor amiga só descobre a tristeza um mês depois.'],
 ['a','A amiga avisada tarde faz falta porque a máquina não oferece o “afeto catalisador” da psiquiatra Nise da Silveira, a força despertada na pessoa pela presença amiga, livre e confiante de alguém ao lado.'],
 ['g','Assim, a conversa perfeita com a tela consola por uma noite e adia o abraço de quem poderia ficar.']];
window.TEMA={
 titulo:"IA e relações humanas",selos:["Tema para casa 44", "UFGD"],fecho:true,arte:"Muro de celulares entre duas pessoas, que perde um bloco a cada etapa",
 frase:"Os <b>impactos</b> da <b>inteligência artificial</b> na construção das <b>relações humanas</b> contemporâneas",
 fim:"As duas pessoas se encontraram",ganhos:{leu:"O primeiro celular saiu do muro",visto:"Mais um celular saiu do muro"},
 videos:['metade','citou','isso','ademais'],
 textos:["Intimidade simulada com máquinas", "Amigo virtual precisa de limite", "O ser humano no centro da IA"],
 numeros:[["1 em cada 5", "estudantes ouvidos em escolas de todas as regiões do país recorre com frequência à IA quando se sente sozinho.", "Arco Educação, na CNN Brasil, 06/06/2026", 1, "pessoa", 1, 5],
  ["52%", "dos estudantes ouvidos na mesma pesquisa têm alguma ou muita dificuldade para fazer novos amigos.", "Arco Educação, na CNN Brasil, 06/06/2026", 0],
  ["28%", "dos usuários que se consideram avançados em IA conversam com ela por companhia.", "Talk Inc, na Forbes Brasil, 01/12/2026", 1]],
 lenteFrase:"Os <mark class=\"m1\">impactos</mark> da <b>inteligência artificial</b> na <b>construção</b> das <mark class=\"m2\">relações humanas</mark> contemporâneas",
 lentes:[["Cognitivo", "O que a frase pede?", "“Impactos” pede os efeitos da máquina no modo de criar e manter vínculos."], ["Social", "Quem é mais afetado?", "Adolescentes, idosos e pessoas que se sentem sozinhas."], ["Emocional", "Que valores estão em jogo?", "Afeto, confiança, empatia e respeito à diferença."]],
 lados:["A IA ajuda a comunicação e já tem regras", "A máquina oferece companhia sem convivência"],
 lado1:"LGPD: a pessoa controla os seus dados",mapaImg:"ela",
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
