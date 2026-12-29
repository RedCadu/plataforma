/* Tema 194 · Medicalização da vida (tema para casa 73, UNESP). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'emplasto',a:'Machado de Assis',b:'Memórias Póstumas de Brás Cubas',r:'Brás Cubas queria curar a tristeza e ver o próprio nome no rótulo.',m:'O personagem sonha em inventar um emplasto contra a melancolia, de olho no lucro e na fama.',p:'Introdução',c:'br'},
 {o:'socrates',a:'Sócrates',b:'Fedro, de Platão',r:'A palavra grega para remédio também significava veneno.',m:'No diálogo, aparece a palavra phármakon, usada pelos gregos para remédio e para veneno.',p:'Introdução',c:'la',semDe:true},
 {o:'reforma',a:'Lei da Reforma Psiquiátrica',b:'Cuidado em saúde mental',r:'Quem adoece tem direito a cuidado, e não só a uma receita.',m:'A lei garante tratamento humano e prioriza o cuidado na comunidade.',p:'Lado 1',c:'gr'},
 {o:'dunker',a:'Christian Dunker',b:'Reinvenção da Intimidade',r:'Quem dá nome à dor ganha poder sobre quem sofre.',m:'O psicanalista mostra que o modo de contar e de reconhecer o sofrimento envolve poder.',p:'Lado 2, caminho A',c:'br'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'O anúncio vende primeiro a falta e só depois o remédio.',m:'O geógrafo mostra que as empresas produzem o consumidor antes do produto.',p:'Lado 2, caminho B',c:'cr'},
 {o:'foucault',a:'Michel Foucault',b:'Vigiar e Punir',r:'Um corpo calmo interessa a quem precisa manter a ordem.',m:'O filósofo mostra como a escola e a fábrica treinam corpos obedientes e produtivos.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Tristeza com nome pronto',d:'O vídeo lista cinco sinais, e a jovem sai dele com um diagnóstico.',a:3,p:'Escuta antes do rótulo',e:[['Pede','que a escola e o posto de saúde ofereçam conversa com um psicólogo'],['Vantagem','a pessoa entende o que sente antes de aceitar um laudo']]},
 B:{t:'Cápsula na vitrine',d:'O influenciador vende a cápsula do foco com cupom de desconto.',a:4,p:'Remédio fora da vitrine',e:[['Pede','que a propaganda de remédios seja fiscalizada também nas redes'],['Vantagem','a receita nasce da consulta, e não do anúncio']]},
 C:{t:'Ninguém sai do padrão',d:'O calado, o agitado e o triste ouvem a mesma pergunta: tem laudo?',a:5,p:'Espaço para a diferença',e:[['Pede','que a escola acolha ritmos diferentes antes de pedir um diagnóstico'],['Vantagem','o remédio fica com quem precisa dele']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o remédio seja indispensável em muitos casos, a medicalização da vida interessa mais a quem vende do que a quem sofre.'],
 ['v','De fato, dois meses depois da morte do marido, uma professora chora na consulta. O médico olha o relógio, nada pergunta sobre o casamento de trinta anos e entrega a receita de um comprimido para dormir.'],
 ['a','A receita entregue sem conversa confirma o estudo de Joel Birman, em “Mal-estar na Atualidade”, sobre uma psiquiatria centrada no medicamento, pois o comprimido ocupa o lugar da escuta.'],
 ['g','Assim, a farmácia ganha uma cliente fiel, e a professora perde o tempo necessário para viver a saudade.']];
window.TEMA={
 titulo:'Medicalização da vida',selos:['Tema para casa 73','UNESP'],fecho:true,arte:'Boneco coberto de etiquetas, que caem uma a uma a cada etapa',
 frase:'<b>Medicalização</b> da <b>vida</b>: <b>a quem interessa</b>?',
 fim:'Sobrou a pessoa inteira',ganhos:{leu:'A primeira etiqueta caiu',visto:'Mais uma etiqueta caiu'},
 videos:['metade','citou','isso','ademais'],
 textos:['A dor comum vira diagnóstico','Remédio em alta, risco também','Tristeza nem sempre é doença'],
 numeros:[['De 0,8% para 7,6%','foi o salto no uso de analgésicos opioides na população geral do Brasil entre 2012 e 2023.','Conselho Federal de Farmácia, 31/03/2025',1],
  ['R$ 269,6 bilhões','foi o faturamento do varejo farmacêutico brasileiro em 12 meses, até setembro de 2026.','Abafarma e IQVIA, na Medicina S/A, 08/12/2026',0],
  ['15%','das pessoas que consultam a inteligência artificial sobre saúde já tomaram remédio por sugestão dela.','Nexus e A.C.Camargo Cancer Center, no Brasil 61, 09/12/2026',1]],
 lenteFrase:'<b>Medicalização</b> da <mark class="m2">vida</mark>: <mark class="m1">a quem interessa</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','“A quem interessa?” cobra nomes: diga quem ganha com o diagnóstico apressado.'],['Social','Quem é mais afetado?','Adolescentes que se diagnosticam pela tela e alunos fora do padrão da turma.'],['Emocional','Que valores estão em jogo?','Escuta, autonomia, cuidado e direito de ficar triste.']],
 lados:['O cuidado certo alivia e devolve qualidade de vida','O diagnóstico apressado serve a quem vende e controla'],
 lado1:'Lei da Reforma Psiquiátrica: cuidado, e não só receita',mapaImg:'emplasto',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
