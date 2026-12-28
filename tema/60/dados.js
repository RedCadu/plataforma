/* Tema 60 · Polarização política na escola (UEMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'machado',a:'Machado de Assis',b:'Esaú e Jacó',r:'A política ainda separa irmãos, famílias e colegas de turma.',m:'Os gêmeos Pedro e Paulo, um monarquista e outro republicano, brigam desde o ventre da mãe.',p:'Introdução',c:'br'},
 {o:'sergio',a:'Sérgio Buarque de Holanda',b:'Raízes do Brasil',r:'Nas redes, a emoção política virou hostilidade e chegou à escola.',m:'O historiador descreve o homem cordial, que age mais pela emoção do que pela regra nas relações públicas.',p:'Introdução',c:'la'},
 {o:'gremio',a:'Lei do Grêmio Livre',b:'Organização estudantil',r:'O debate entre alunos já é uma prática da própria escola.',m:'Garante aos estudantes o direito de se organizar dentro da escola.',p:'Lado 1',c:'gr'},
 {o:'ponde',a:'Luiz Felipe Pondé',b:'A Era do Ressentimento',r:'As redes levam o ressentimento pronto para a sala de aula.',m:'O filósofo mostra como o ressentimento passou a guiar o debate contemporâneo.',p:'Lado 2, caminho A',c:'br'},
 {o:'anisio',a:'Anísio Teixeira',b:'Educação Não É Privilégio',r:'Com medo, o professor evita o debate, e a formação democrática para.',m:'O educador defende a escola pública como espaço de formação democrática.',p:'Lado 2, caminho B',c:'cr'},
 {o:'karnal',a:'Leandro Karnal',b:'Todos Contra Todos',r:'O rótulo político vira xingamento entre colegas.',m:'O historiador analisa o ódio como prática cotidiana no Brasil.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'As redes armam o conflito',d:'O algoritmo mostra ao aluno só quem pensa como ele.',a:3,p:'Desarmar o debate',e:[['Pede','que a escola ensine o aluno a ler as redes com olhar crítico'],['Vantagem','a divergência volta a ser conversa']]},
 B:{t:'O professor sob suspeita',d:'Com aulas filmadas e denúncias, o professor evita o debate.',a:4,p:'O professor livre para mediar',e:[['Pede','que o professor volte a conduzir o debate sem medo'],['Vantagem','a sala de aula recupera o espaço do diálogo']]},
 C:{t:'O rótulo vira exclusão',d:'O apelido político isola o colega no grupo, no recreio e nas redes.',a:5,p:'Diferença sem rótulo',e:[['Pede','que a opinião política deixe de ser motivo de exclusão'],['Vantagem','todos os alunos se sentem parte da turma']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a escola tenha a missão de ensinar o diálogo, a polarização política já desgasta a convivência entre estudantes de Mato Grosso do Sul.'],
 ['v','De fato, em um trabalho de História, um aluno critica um governo, e o colega responde com um apelido. No dia seguinte, o grupo se separa, e metade da turma muda de carteira.'],
 ['a','A crítica recebida como ofensa pessoal revela o traço descrito por Sérgio Buarque de Holanda, em “Raízes do Brasil”, do homem cordial, guiado pela emoção até nos assuntos públicos.'],
 ['g','Assim, a sala de aula perde o debate, ganha uma fronteira, e o estudante sul-mato-grossense deixa de aprender a conviver com quem discorda.']];
window.TEMA={
 titulo:'Polarização na escola',selos:['Tema da sala 30','UEMS'],fecho:true,arte:'Mesa de escola partida ao meio, que se junta a cada etapa',
 frase:'Os <b>reflexos</b> da <b>polarização política</b> na <b>convivência escolar</b> em Mato Grosso do Sul',
 fim:'A mesa está inteira',ganhos:{leu:'As duas partes se aproximaram',visto:'As partes chegaram mais perto'},
 videos:['metade','citou','isso','ademais'],
 textos:['Quando o adversário vira inimigo','A escola deve acolher as ideias','A briga de casa chega à sala','O bullying em MS supera a média','A violência cresceu na escola'],
 numeros:[['9 em cada 10','professores ouvidos no país já sofreram, presenciaram ou souberam de casos de perseguição ou censura.','UFF, na IstoÉ, 06/12/2025',1,'pessoa',9,10],
  ['52,7%','dos brasileiros já romperam ou reduziram o contato com amigos ou parentes por causa da política.','Instituto Informa, em O Hoje, 19/07/2026',0],
  ['28%','dos eleitores não aprovariam o casamento de um filho com quem votou no candidato adversário.','Quaest, em A Crítica, 09/11/2026',1],
  ['9,3%','dos estudantes de 13 a 17 anos de MS agrediram colegas de escola duas vezes ou mais em 30 dias.','IBGE, em A Crítica, 25/03/2026',0]],
 lenteFrase:'Os <mark class="m1">reflexos</mark> da <b>polarização política</b> na <mark class="m2">convivência escolar</mark> em Mato Grosso do Sul',
 lentes:[['Cognitivo','O que a frase pede?','“Reflexos” pede como a briga política dos adultos aparece no dia a dia da escola.'],['Social','Quem é mais afetado?','Estudantes que pensam diferente da maioria da turma, professores e famílias.'],['Emocional','Que valores estão em jogo?','Respeito à opinião do outro, empatia, diálogo e convivência democrática.']],
 lados:['A escola é o espaço da convivência democrática','A intolerância chega antes do diálogo'],
 lado1:'Lei do Grêmio Livre: debate na escola',mapaImg:'machado',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
