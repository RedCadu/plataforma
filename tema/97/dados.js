/* Tema para casa 66 · Saúde mental futura (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'Calar a tristeza com um comprimido não é o mesmo que cuidar.',m:'No romance, todos tomam soma, uma pílula que apaga qualquer incômodo.',p:'Introdução',c:'br'},
 {o:'laranja',a:'José Mauro de Vasconcelos',b:'O Meu Pé de Laranja Lima',r:'Toda criança precisa de alguém disposto a ouvir.',m:'No romance, o menino Zezé apanha em casa e desabafa com um pé de laranja lima.',p:'Introdução',c:'la'},
 {o:'escola',a:'Lei da Psicologia Escolar',b:'Psicólogos na rede pública',r:'A lei já leva o cuidado emocional para dentro da escola.',m:'Prevê psicólogos e assistentes sociais nas redes públicas de educação básica.',p:'Lado 1',c:'gr'},
 {o:'dunker',a:'Christian Dunker',b:'Reinvenção da Intimidade',r:'A dor do jovem precisa ser reconhecida para virar cuidado.',m:'O psicanalista mostra que o sofrimento depende do reconhecimento do outro para receber atenção.',p:'Lado 2, caminho A',c:'br'},
 {o:'kehl',a:'Maria Rita Kehl',b:'O Tempo e o Cão',r:'Sem tempo vazio, a criança não aprende a lidar com o que sente.',m:'A psicanalista relaciona a depressão à pressa de uma sociedade que não suporta a espera.',p:'Lado 2, caminho B',c:'cr'},
 {o:'krenak',a:'Ailton Krenak',b:'Ideias para Adiar o Fim do Mundo',r:'Cuidar da Terra também é cuidar da mente de quem vem depois.',m:'O pensador indígena critica uma humanidade que se separou da Terra e propõe contar outras histórias.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Pedido de ajuda sem resposta',d:'O adolescente conta a tristeza e ouve que é drama da idade.',a:3,p:'Escuta desde cedo',e:[['Pede','que a escola e o posto de saúde acolham o jovem antes da crise'],['Vantagem','o sofrimento é cuidado no começo, e a família aprende a ouvir']]},
 B:{t:'Infância de agenda cheia',d:'Aula, curso, treino e ranking: não sobra tarde para brincar.',a:4,p:'Tempo de não fazer nada',e:[['Pede','que a família e a escola protejam horas livres, sem cobrança'],['Vantagem','a criança descansa, cria e convive']]},
 C:{t:'Medo do amanhã',d:'A fumaça e a enchente fazem o jovem duvidar do próprio futuro.',a:5,p:'Um futuro possível',e:[['Pede','que os adultos cuidem do planeta e deem ao jovem voz nas decisões'],['Vantagem','a esperança nasce de ação concreta, e não de frase pronta']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora se fale mais em saúde mental, o bem-estar das gerações futuras está em risco antes mesmo da adolescência.'],
 ['v','De fato, um menino de sete anos passa a tarde no quarto, com três telas ligadas e a janela fechada. Na praça em frente, o balanço está vazio, e, à noite, ele não consegue dormir.'],
 ['a','O balanço vazio preocupa o pediatra Daniel Becker, defensor da brincadeira livre e do contato com a natureza, pois a infância confinada produz crianças cada vez mais ansiosas.'],
 ['g','Assim, cuidar das gerações futuras depende menos de um novo remédio e mais de uma tarde na rua com os amigos.']];
window.TEMA={
 titulo:'Saúde mental futura',selos:['Tema para casa 66','UFGD'],fecho:true,arte:'Ninho desfeito, que ganha ramos novos a cada etapa',
 frase:'<b>Saúde mental</b> e <b>bem-estar</b> das <b>gerações futuras</b>',
 fim:'O ninho está pronto para quem vem',ganhos:{leu:'O primeiro ramo entrou no ninho',visto:'O ninho ganhou mais uma volta'},
 videos:['metade','citou','isso','ademais'],
 textos:['O mundo cuida pouco da mente','Trocaram o quintal pelo celular','O recreio voltou a ser recreio'],
 numeros:[['28,9%','dos estudantes de 13 a 17 anos disseram se sentir tristes sempre ou na maioria das vezes, nos 30 dias anteriores à pesquisa.','IBGE, PeNSE 2024, no IBGE Educa, 2026',1],
  ['42,9%','desses estudantes disseram se sentir irritados, nervosos ou mal-humorados por qualquer coisa.','IBGE, PeNSE 2024, no IBGE Educa, 2026',0],
  ['15,7%','das escolas públicas brasileiras contam com psicólogo.','Inep, no jornal O Hoje, 14/07/2025',1]],
 lenteFrase:'<mark class="m1">Saúde mental e bem-estar</mark> das <mark class="m2">gerações futuras</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Futuras” pede um olhar para a frente: o que fazemos hoje decide como elas vão viver.'],['Social','Quem é mais afetado?','Crianças e adolescentes sem escuta em casa e sem psicólogo na escola.'],['Emocional','Que valores estão em jogo?','Acolhimento, esperança e tempo de infância.']],
 lados:['A lei já leva o cuidado emocional à escola','Falta escuta, sobra pressa e cresce o medo do amanhã'],
 lado1:'Lei da Psicologia Escolar: cuidado na escola',mapaImg:'huxley',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
