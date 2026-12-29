/* Tema para casa 46 · Redes e identidades (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:"machado",a:"Machado de Assis",b:"Esaú e Jacó",r:"Nas redes, a posição política ainda separa até os irmãos.",m:"Os gêmeos Pedro e Paulo, um monarquista e outro republicano, brigam desde o ventre da mãe.",p:"Introdução",c:"br"},
 {o:"oswald",a:"Oswald de Andrade",b:"Manifesto Antropófago",r:"Dá para devorar a cultura do mundo sem perder a própria.",m:"O modernista propõe “devorar” a cultura estrangeira para criar algo brasileiro.",p:"Introdução",c:"la"},
 {o:"cadeado",a:"Marco Civil da Internet",b:"Pluralidade e diversidade na rede",r:"A rede brasileira nasceu, na lei, aberta a todas as vozes.",m:"A lei põe a pluralidade e a diversidade entre os fundamentos do uso da internet no Brasil.",p:"Lado 1",c:"gr"},
 {o:"karnal",a:"Leandro Karnal",b:"Todos Contra Todos",r:"O rótulo político passa a valer mais do que o parentesco.",m:"O historiador analisa o ódio como prática cotidiana no Brasil.",p:"Lado 2, caminho A",c:"br"},
 {o:"pariser",a:"Eli Pariser",b:"O Filtro Invisível",r:"Quem só vê iguais acredita que todos pensam como ele.",m:"O ativista mostra que o algoritmo escolhe o que cada usuário vê, sem que ele perceba.",p:"Lado 2, caminho B",c:"cr"},
 {o:"krenak",a:"Ailton Krenak",b:"Ideias para Adiar o Fim do Mundo",r:"Para viralizar, a cultura local entra em um molde igual para todos.",m:"O pensador indígena critica a ideia de uma humanidade única, que apaga a diferença entre os povos.",p:"Lado 2, caminho C",c:"br"}];
const CAMINHOS={
 A:{t:"Adversário vira inimigo",d:"Uma briga no grupo da família acaba com o almoço de domingo.",a:3,p:"Discordar sem romper",e:[["Pede","que a discussão política nas redes volte a ter respeito"],["Vantagem","a pessoa defende uma ideia sem perder a família"]]},
 B:{t:"Bolha de iguais",d:"A tela repete sempre a mesma opinião e esconde as outras.",a:4,p:"Janela para fora da bolha",e:[["Pede","que a escola ensine o jovem a buscar fontes diferentes"],["Vantagem","ele escolhe a própria posição, em vez de recebê-la pronta"]]},
 C:{t:"Cultura no molde da tela",d:"A dança do bairro perde o passo próprio para caber no vídeo da moda.",a:5,p:"Sotaque que aparece",e:[["Pede","que artistas locais ganhem espaço e formação para publicar"],["Vantagem","cada cultura se mostra do próprio jeito"]]}};
const PARAGRAFO=[
 ['k','Entretanto, embora as redes sociais fortaleçam identidades culturais e políticas antes ignoradas, a mesma tela transforma diferença em alvo.'],
 ['v','De fato, uma jovem publica um vídeo sobre o cabelo crespo da avó e recebe mensagens de carinho do país inteiro. No dia seguinte, centenas de perfis repetem ofensas, e ela apaga a publicação.'],
 ['a','O vídeo apagado mostra a importância da ideia de Djamila Ribeiro, em “O que é Lugar de Fala”, de ampliar as vozes de grupos silenciados pela história, pois a ofensa em massa devolve a jovem ao silêncio.'],
 ['g','Assim, a rede só consolida uma identidade quando garante, além do espaço para falar, a segurança para permanecer.']];
window.TEMA={
 titulo:"Redes e identidades",selos:["Tema para casa 46", "UFGD"],fecho:true,arte:"Bolhas de sabão com uma pessoa dentro de cada uma, que se abrem uma a uma a cada etapa",
 frase:"A <b>influência</b> das <b>redes sociais</b> na consolidação de <b>identidades culturais e políticas</b>",
 fim:"Todas as bolhas se abriram",ganhos:{leu:"A primeira bolha se abriu",visto:"Mais uma bolha se abriu"},
 videos:['metade','citou','isso','ademais'],
 textos:["Da indignação à mobilização", "A tela é a porta de entrada", "A identidade deixou de ser fixa"],
 numeros:[["52,7%", "dos brasileiros já romperam ou reduziram o contato com amigos ou familiares por diferenças políticas.", "Instituto Informa, em O Hoje, 19/07/2026", 1],
  ["54%", "dos brasileiros têm nos meios digitais a principal fonte de notícias.", "DataSenado, dados de 2025, divulgados em 30/03/2026", 0],
  ["56%", "dos usuários de WhatsApp ou Telegram ouvidos têm medo de comentar sobre política no WhatsApp.", "InternetLab, na Gazeta do Povo, 15/12/2025", 1]],
 lenteFrase:"A <mark class=\"m1\">influência</mark> das <b>redes sociais</b> na <b>consolidação</b> de <mark class=\"m2\">identidades culturais e políticas</mark>",
 lentes:[["Cognitivo", "O que a frase pede?", "“Influência” pede como a rede age sobre o modo de cada um se definir."], ["Social", "Quem é mais afetado?", "Jovens que formam a identidade on-line e culturas locais."], ["Emocional", "Que valores estão em jogo?", "Pertencimento, respeito à diferença e liberdade de pensar."]],
 lados:["A rede dá voz a culturas antes ignoradas", "A rede fecha as pessoas em grupos rivais"],
 lado1:"Marco Civil da Internet: rede para todas as vozes",mapaImg:"machado",
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
