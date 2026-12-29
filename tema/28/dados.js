/* Tema para casa 28 · Transtornos romantizados (Vestibular). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:"clarice",a:"Clarice Lispector",b:"A Hora da Estrela",r:"Faltavam palavras a Macabéa. Hoje, sobram rótulos nas redes.",m:"No romance, Macabéa não sabe dar nome ao que sente.",p:"Introdução",c:"br"},
 {o:"huxley",a:"Aldous Huxley",b:"Admirável Mundo Novo",r:"Antes se escondia a dor. Hoje ela é exibida, mas nem sempre cuidada.",m:"No romance, o sofrimento é escondido com prazer em doses.",p:"Introdução",c:"la"},
 {o:"reforma",a:"Lei da Reforma Psiquiátrica",b:"Cuidado em liberdade",r:"Falar de saúde mental nas redes também ajuda a vencer o estigma.",m:"A lei protege os direitos de quem tem transtorno mental e defende o cuidado em liberdade.",p:"Lado 1",c:"gr"},
 {o:"pariser",a:"Eli Pariser",b:"O Filtro Invisível",r:"Depois do primeiro vídeo, o algoritmo repete o mesmo rótulo.",m:"O ativista mostra como o algoritmo entrega a cada usuário mais do mesmo conteúdo.",p:"Lado 2, caminho A",c:"br"},
 {o:"carr",a:"Nicholas Carr",b:"A Geração Superficial",r:"O vídeo curto entrega um rótulo no lugar da compreensão.",m:"O escritor mostra a troca da compreensão profunda pela informação rápida.",p:"Lado 2, caminho B",c:"cr"},
 {o:"chaui",a:"Marilena Chauí",b:"Convite à Filosofia",r:"Quem se medica sozinho deixa de investigar a origem da dor.",m:"A filósofa explica a alienação de quem não reconhece as condições que moldam a própria vida.",p:"Lado 2, caminho C",c:"br"}];
const CAMINHOS={
 A:{t:"Autodiagnóstico",d:"O vídeo curto toma o lugar da avaliação de um profissional.",a:3,p:"Diagnóstico de verdade",e:[["Agente","o SUS"],["Ação","ampliar o acesso à avaliação em saúde mental"],["Meio","atendimento nos CAPS e nas unidades básicas"],["Finalidade","que ninguém dependa de vídeo para se diagnosticar"],["Detalhamento","com prioridade aos jovens"]]},
 B:{t:"Transtorno como identidade",d:"O sofrimento vira turma, e o rótulo vale como crachá.",a:4,p:"Conteúdo confiável",e:[["Agente","os conselhos de psicologia e psiquiatria"],["Ação","produzir conteúdo nas redes"],["Meio","perfis oficiais com linguagem jovem"],["Finalidade","que a informação correta circule"],["Detalhamento","em parceria com influenciadores"]]},
 C:{t:"Automedicação",d:"O remédio é usado sem acompanhamento profissional.",a:5,p:"Remédio com receita",e:[["Agente","a Anvisa"],["Ação","reforçar o controle de medicamentos psiquiátricos"],["Meio","fiscalização de farmácias e vendas on-line"],["Finalidade","que ninguém se automedique"],["Detalhamento","com campanhas sobre os riscos"]]}};
const PARAGRAFO=[
 ['k','Entretanto, embora as redes sociais tenham reduzido o silêncio, a romantização de transtornos mentais leva à banalização do sofrimento.'],
 ['v','De fato, uma adolescente assiste a um vídeo com cinco sinais de um transtorno, reconhece três e escreve o nome dele no perfil. Ganha seguidores, mas não marca consulta nem conta em casa o motivo da tristeza.'],
 ['a','O nome no perfil, sem a história por trás, justifica a crítica de Christian Dunker, em “Mal-estar, Sofrimento e Sintoma”, à pressa em classificar, pois a etiqueta enquadra a dor e não explica a causa dela.'],
 ['g','Assim, o rótulo recebe curtidas, o sofrimento continua sem cuidado, e quem tem o diagnóstico verdadeiro passa a ser levado menos a sério.']];
window.TEMA={
 titulo:"Transtornos romantizados",selos:["Tema para casa 28", "Vestibular"],arte:"Novelo embaraçado dentro do perfil de uma cabeça, que se desenrola a cada etapa",
 frase:"A <b>romantização</b> de <b>transtornos mentais</b> nas <b>redes sociais</b>",
 fim:"O novelo virou um fio só",ganhos:{leu:"A primeira volta do novelo se soltou",visto:"Mais uma volta do novelo se soltou"},
 videos:['metade','citou','isso','ademais'],
 textos:["Vídeo popular também engana", "Sofrimento não é estilo"],
 numeros:[["3.158", "Centros de Atenção Psicossocial, os CAPS, formam a rede pública de cuidado em saúde mental no Brasil.", "Ministério da Saúde, na Agência Gov, 14/10/2026", 1],
  ["79 milhões", "de procedimentos foram realizados pela rede pública de saúde mental em 2025.", "Ministério da Saúde, na Agência Gov, 14/10/2026", 0],
  ["Até 56%", "das postagens sobre saúde mental analisadas em uma revisão de estudos eram imprecisas ou sem fundamento.", "Agência Einstein, na CNN Brasil, 27/05/2026", 1]],
 lenteFrase:"A <mark class=\"m1\">romantização</mark> de <mark class=\"m2\">transtornos mentais</mark> nas <b>redes sociais</b>",
 lentes:[["Cognitivo", "O que a frase pede?", "“Romantização” pede mostrar como a rede trata o sofrimento como algo bonito ou comum."], ["Social", "Quem é mais afetado?", "Jovens usuários das redes e quem tem um diagnóstico real."], ["Emocional", "Que valores estão em jogo?", "Acolhimento, identidade e responsabilidade."]],
 lados:["As redes ajudam a conscientizar", "As redes também banalizam os transtornos"],
 lado1:"Reforma Psiquiátrica: cuidado, não estigma",mapaImg:"clarice",
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
