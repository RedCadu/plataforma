/* Tema 55 (para casa) · Solidariedade (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'saramago',a:'José Saramago',b:'Ensaio sobre a Cegueira',r:'Na crise, quem cuida do outro salva também a convivência.',m:'No romance, uma mulher que ainda enxerga guia um grupo de cegos e o ajuda a sobreviver.',p:'Introdução',c:'br'},
 {o:'becos',a:'Conceição Evaristo',b:'Becos da Memória',r:'Perder a casa também é perder os vizinhos e a história comum.',m:'O romance conta a vida e as lembranças dos moradores de uma favela em demolição.',p:'Introdução',c:'la'},
 {o:'voluntariado',a:'Lei do Voluntariado',b:'Serviço voluntário reconhecido',r:'Ajudar o outro já tem regra e reconhecimento no país.',m:'Reconhece e organiza o trabalho feito sem pagamento em favor da comunidade.',p:'Lado 1',c:'gr'},
 {o:'sergio',a:'Sérgio Buarque de Holanda',b:'Raízes do Brasil',r:'A porta se abre para o primo e continua fechada para o vizinho.',m:'O historiador mostra que, entre nós, a solidariedade se prende à família e aos amigos.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A cesta da campanha não substitui o direito à comida.',m:'O jornalista mostra a distância entre os direitos escritos e a vida de quem não os recebe.',p:'Lado 2, caminho B',c:'cr'},
 {o:'dunker',a:'Christian Dunker',b:'Mal-Estar, Sofrimento e Sintoma',r:'Quem mora atrás do muro não sabe quem pede socorro.',m:'O psicanalista critica a vida em condomínio, que usa o muro para afastar as diferenças.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Ajuda só para os conhecidos',d:'A família abriga os primos e não sabe quem mora em frente.',a:3,p:'Vizinho com nome',e:[['Pede','que os moradores se conheçam e combinem a ajuda antes da emergência'],['Vantagem','ninguém fica para trás por ser desconhecido']]},
 B:{t:'Doação no lugar do direito',d:'A cesta chega no dia da campanha e falta no resto do mês.',a:4,p:'Ajuda e direito juntos',e:[['Pede','que a doação socorra na hora e o poder público garanta o depois'],['Vantagem','a família sai da crise sem depender para sempre da caridade']]},
 C:{t:'Muros entre vizinhos',d:'No condomínio, o morador conhece a câmera, mas não o porteiro.',a:5,p:'Praça de encontro',e:[['Pede','que o bairro tenha praça, horta e festa abertas a todos'],['Vantagem','o laço nasce no dia comum e resiste no dia difícil']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora as crises despertem a solidariedade, a reconstrução de laços comunitários para quando a ajuda termina junto com a notícia.'],
 ['v','De fato, no mês da enchente, chegam roupas, água e voluntários de vários estados. Quando as câmeras vão embora, uma vizinha, também sem casa, continua a dividir o arroz com a família do lado.'],
 ['a','O arroz dividido entre duas pobrezas lembra “Morte e Vida Severina”, de João Cabral de Melo Neto, na cena em que os vizinhos, quase sem nada, levam presentes simples ao menino recém-nascido no mangue.'],
 ['g','Assim, a comunidade se mede menos pela doação da primeira semana e mais por quem permanece depois dela.']];
window.TEMA={
 titulo:'Solidariedade',selos:['Tema para casa 55','UFGD'],fecho:true,arte:'Panelão vazio no meio da rua, que ganha um ingrediente dos vizinhos a cada etapa',
 frase:'O <b>papel</b> da <b>solidariedade</b> na <b>reconstrução</b> de <b>laços comunitários</b> em <b>tempos de crise</b>',
 fim:'A panela alimenta a rua inteira',ganhos:{leu:'O primeiro vizinho trouxe um ingrediente',visto:'Mais um ingrediente na panela'},
 videos:['metade','citou','isso','ademais'],
 textos:['A enchente que uniu voluntários','Laços que sustentam a sociedade','Quem tem fome tem pressa'],
 numeros:[['55 pontos','de 0 a 100: é a confiança do brasileiro nos vizinhos. Na família, são 80 pontos.','Índice de Confiança Social, no Estado de Minas, 30/07/2026',1],
  ['78%','dos adultos com renda familiar acima de um salário mínimo fizeram alguma doação em 2024: dinheiro, bens ou tempo.','Pesquisa Doação Brasil, IDIS, 2025',0],
  ['Metade','da população pesquisada doou para situações de emergência em 2024.','Pesquisa Doação Brasil, IDIS, 2025',1]],
 lenteFrase:'O <mark class="m1">papel</mark> da <b>solidariedade</b> na <b>reconstrução</b> de <mark class="m2">laços comunitários</mark> em <b>tempos de crise</b>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “papel” pede a função da solidariedade: o que ela reconstrói.'],['Social','Quem é mais afetado?','Famílias atingidas por enchentes, fome ou desemprego e quem vive isolado.'],['Emocional','Que valores estão em jogo?','Empatia, confiança, cuidado e pertencimento.']],
 lados:['Na crise, o brasileiro se mobiliza para ajudar','A ajuda ainda não alcança quem está fora do círculo'],
 lado1:'Lei do Voluntariado: ajudar é reconhecido',mapaImg:'saramago',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
