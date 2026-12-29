/* Tema para casa 47 · Serviço voluntário (EsPCEx). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:"betinho",a:"Herbert de Souza, o Betinho",b:"A campanha de Betinho contra a fome",r:"Gente comum, em comitês de bairro, também muda o país.",m:"Nos anos 1990, o sociólogo mobilizou voluntários de todo o Brasil na Ação da Cidadania.",p:"Introdução",c:"br",semDe:true},
 {o:"saramago",a:"José Saramago",b:"Ensaio sobre a Cegueira",r:"Quem enxerga a dificuldade do outro tem o dever de ajudar.",m:"No romance, a única mulher que ainda vê cuida dos cegos e assume a responsabilidade pelo grupo.",p:"Introdução",c:"la"},
 {o:"escola",a:"Lei de Diretrizes e Bases",b:"Preparo para a cidadania",r:"Formar cidadãos já é tarefa da escola brasileira.",m:"A lei inclui o preparo para o exercício da cidadania entre as finalidades da educação.",p:"Lado 1",c:"gr"},
 {o:"sergio",a:"Sérgio Buarque de Holanda",b:"Raízes do Brasil",r:"O brasileiro ajuda o amigo e esquece o espaço de todos.",m:"O historiador descreve o homem cordial, guiado pelos laços de família e de amizade até na vida pública.",p:"Lado 2, caminho A",c:"br"},
 {o:"kehl",a:"Maria Rita Kehl",b:"O Tempo e o Cão",r:"Na agenda apressada, o tempo do outro é o primeiro corte.",m:"A psicanalista analisa uma sociedade acelerada, sem tempo para a experiência.",p:"Lado 2, caminho B",c:"cr"},
 {o:"anisio",a:"Anísio Teixeira",b:"Educação Não É Privilégio",r:"Cidadania se aprende na prática, e não só no quadro.",m:"O educador defende uma escola pública capaz de formar para a vida em comum, e não só para a prova.",p:"Lado 2, caminho C",c:"br"}];
const CAMINHOS={
 A:{t:"Ajuda só para os de casa",d:"Todos socorrem o primo, mas ninguém cuida da praça do bairro.",a:3,p:"A praça é de todos",e:[["Pede","que cada morador assuma uma tarefa no próprio bairro"],["Vantagem","o cuidado com o espaço comum vira hábito e fortalece a pátria"]]},
 B:{t:"Agenda sem lugar para o outro",d:"Trabalho, estudo e tela ocupam até a hora de servir.",a:4,p:"Uma hora para servir",e:[["Pede","que o jovem reserve um tempo fixo para uma causa"],["Vantagem","a disciplina de servir forma o caráter"]]},
 C:{t:"Cidadania só na teoria",d:"O aluno copia a lista de deveres e nunca participa de um mutirão.",a:5,p:"Escola em ação",e:[["Pede","que os projetos escolares cheguem ao asilo, à creche e à praça"],["Vantagem","o estudante aprende o dever cívico fazendo"]]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o brasileiro se mova diante de grandes tragédias, o serviço voluntário e o compromisso cívico ainda ocupam pouco espaço na formação do cidadão.'],
 ['v','De fato, no Natal, uma turma arrecada alimentos, tira fotos com as caixas e recebe elogios da escola. Em março, a mesma família volta a pedir ajuda, e ninguém da turma lembra o endereço.'],
 ['a','O endereço esquecido mostra a diferença entre a campanha e o projeto do sociólogo Betinho, criador da Ação da Cidadania, movimento organizado em comitês de bairro para tratar a solidariedade como dever permanente.'],
 ['g','Assim, a doação de um dia alivia a fome, e o compromisso de um ano inteiro forma um cidadão.']];
window.TEMA={
 titulo:"Serviço voluntário",selos:["Tema para casa 47", "EsPCEx"],fecho:true,arte:"Caixa de doações vazia, que ganha um item a cada etapa",
 frase:"O <b>valor</b> do <b>serviço voluntário</b> e do <b>compromisso cívico</b> na <b>formação do cidadão</b>",
 fim:"A caixa está pronta para a entrega",ganhos:{leu:"A primeira doação entrou na caixa",visto:"Mais uma doação na caixa"},
 videos:['metade','citou','isso','ademais'],
 textos:["Poucos brasileiros são voluntários", "Direitos e deveres andam juntos", "O bem comum sustenta a república"],
 numeros:[["93%", "foi o aumento de mesários voluntários nas eleições entre 2018 e 2026. Em 2026, 830 mil pessoas se inscreveram.", "Justiça Eleitoral, no ES Hoje, 13/12/2026", 1],
  ["42%", "das pessoas que nunca foram voluntárias dizem ter interesse em atuar.", "Pesquisa Voluntariado Brasil 2026, no portal Viva, 07/12/2026", 0],
  ["47 anos", "é a idade média de quem atua no voluntariado. Em 2021, era de 43.", "Pesquisa Voluntariado Brasil 2026, no portal Viva, 07/12/2026", 1]],
 lenteFrase:"O <mark class=\"m1\">valor</mark> do <b>serviço voluntário</b> e do <b>compromisso cívico</b> na formação do <mark class=\"m2\">cidadão</mark>",
 lentes:[["Cognitivo", "O que a frase pede?", "“Valor” pede a importância: o que servir ensina a quem serve."], ["Social", "Quem é mais afetado?", "Jovens em formação e comunidades que dependem dessa ajuda."], ["Emocional", "Que valores estão em jogo?", "Solidariedade, disciplina, responsabilidade e amor à pátria."]],
 lados:["Servir ensina deveres e une a comunidade", "O brasileiro ainda participa pouco da vida comum"],
 lado1:"Lei de Diretrizes e Bases: escola que forma cidadãos",mapaImg:"betinho",
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
