/* Tema 65 · Ultraprocessados (UFMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'engrenagem',a:'Charles Chaplin',b:'Tempos Modernos',r:'Comer virou uma etapa apressada do trabalho.',m:'No filme, uma máquina tenta alimentar o operário sem parar a produção da fábrica.',p:'Introdução',c:'br'},
 {o:'cascudo',a:'Câmara Cascudo',b:'História da Alimentação no Brasil',r:'O arroz com feijão perde espaço para o pacote pronto.',m:'O folclorista mostrou que a comida brasileira é herança indígena, africana e portuguesa.',p:'Introdução',c:'la'},
 {o:'prato',a:'Programa Nacional de Alimentação Escolar',b:'Merenda escolar',r:'A merenda já leva comida de verdade a milhões de estudantes.',m:'O programa restringe os ultraprocessados na merenda e exige compras da agricultura familiar.',p:'Lado 1',c:'gr'},
 {o:'kehl',a:'Maria Rita Kehl',b:'O Tempo e o Cão',r:'A refeição é engolida entre um compromisso e outro.',m:'A psicanalista analisa uma sociedade acelerada, sem tempo para o próprio corpo.',p:'Lado 2, caminho A',c:'br'},
 {o:'josue',a:'Josué de Castro',b:'Geografia da Fome',r:'Na periferia, muitas vezes o dinheiro só alcança o que adoece.',m:'O médico e geógrafo mostra que a fome nasce da desigualdade, e não da natureza.',p:'Lado 2, caminho B',c:'cr'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A proteção contra a publicidade abusiva não chega à criança.',m:'O jornalista denuncia direitos que só existem no papel e não chegam à vida.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Sem tempo para cozinhar',d:'Depois da jornada longa e do ônibus, sobra o pacote pronto.',a:3,p:'Tempo para comer bem',e:[['Pede','que a rotina volte a ter espaço para preparar e fazer as refeições'],['Vantagem','a comida de verdade cabe no dia']]},
 B:{t:'Mais barato encher do que nutrir',d:'O biscoito custa menos do que a fruta e está mais perto.',a:4,p:'Comida de verdade ao alcance',e:[['Pede','que alimentos frescos fiquem mais baratos e mais perto da periferia'],['Vantagem','a família escolhe pela saúde, e não pelo preço']]},
 C:{t:'Publicidade que fala com a criança',d:'Personagem e brinde na embalagem criam o desejo antes da escolha.',a:5,p:'Infância longe do marketing',e:[['Pede','que a criança deixe de ser alvo da propaganda de ultraprocessados'],['Vantagem','os hábitos saudáveis começam cedo']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a merenda escolar já limite os ultraprocessados, a desigualdade ainda leva muitos brasileiros a uma alimentação pobre em nutrientes.'],
 ['v','De fato, em bairros sem feira, a fruta fica longe e cara, e o biscoito recheado está em qualquer esquina. No fim do mês, a mãe escolhe o pacote capaz de encher mais barrigas.'],
 ['a','A escolha imposta pelo preço atualiza a denúncia de Josué de Castro, em “Geografia da Fome”, pois a má alimentação não nasce da vontade da família, e sim da desigualdade.'],
 ['g','Assim, combater os ultraprocessados significa levar comida de verdade ao alcance do bolso, antes de cobrar disciplina de quem não tem opção.']];
window.TEMA={
 titulo:'Ultraprocessados',selos:['Tema da sala 14','UFMS'],fecho:true,arte:'Prato cheio de pacotes, trocados por comida de verdade a cada etapa',
 frase:'<b>Como combater</b> o <b>consumo de ultraprocessados</b> na <b>alimentação dos brasileiros</b>?',
 fim:'O prato tem comida de verdade',ganhos:{leu:'Um pacote saiu do prato',visto:'Mais comida de verdade no prato'},
 videos:['metade','citou','isso','ademais'],
 textos:['O que é ultraprocessado','Mais que o dobro em 40 anos','57 mil mortes prematuras','O pacote no lugar do feijão','Imposto contra o refrigerante'],
 numeros:[['Metade','das crianças comeu ultraprocessados no lanche da véspera, em pesquisa com comunidades do Rio, do Recife e de Belém.','UNICEF, 31/03/2026',1,'pessoa',5,10],
  ['25,7%','dos adultos das capitais do país tinham obesidade em 2024. Em 2006, eram 11,8%.','Vigitel, no ES Hoje, 25/02/2026',0],
  ['16%','foi a queda aproximada do preço médio dos ultraprocessados de 2018 a 2024, já descontada a inflação.','Idec e UFMG, 05/11/2025',1],
  ['40 milhões','de crianças e jovens são atendidos pela merenda, em 150 mil escolas.','Agência Brasil, no Diário do Comércio, 05/02/2025',0]],
 lenteFrase:'<mark class="m1">Como combater</mark> o consumo de <b>ultraprocessados</b> na <b>alimentação</b> dos <mark class="m2">brasileiros</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','“Como combater” pede caminhos para mudar o prato do brasileiro.'],['Social','Quem é mais afetado?','Trabalhadores sem tempo para cozinhar, famílias de baixa renda e crianças.'],['Emocional','Que valores estão em jogo?','Saúde, cultura alimentar e o direito de escolher com informação.']],
 lados:['O país já tem ferramentas para comer melhor','A rotina e o preço empurram para o ultraprocessado'],
 lado1:'Merenda escolar: comida de verdade',mapaImg:'engrenagem',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
