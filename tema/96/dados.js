/* Tema para casa 65 · Turismo sustentável (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'novela',a:'Benedito Ruy Barbosa',b:'Pantanal',r:'A paisagem preservada é o que o turista vem ver.',m:'A novela mostrou ao país inteiro a beleza das águas e dos bichos pantaneiros.',p:'Introdução',c:'br'},
 {o:'tieta',a:'Jorge Amado',b:'Tieta do Agreste',r:'Fábrica ou praia limpa? A dúvida da vila ainda é a do país.',m:'No romance, uma vila do litoral se divide quando uma fábrica poluente promete progresso.',p:'Introdução',c:'la'},
 {o:'arvorelei',a:'Lei Geral do Turismo',b:'Política Nacional de Turismo',r:'A lei já liga a viagem ao cuidado com a natureza.',m:'Organiza o turismo no país e inclui, entre os objetivos, a prática sustentável em áreas naturais.',p:'Lado 1',c:'gr'},
 {o:'bispo',a:'Nêgo Bispo',b:'A Terra Dá, a Terra Quer',r:'Não é sustentável o progresso que afasta o morador da terra.',m:'O pensador quilombola opõe o desenvolvimento, que separa as pessoas da terra, ao envolvimento com ela.',p:'Lado 2, caminho A',c:'br'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'O dinheiro do turista passa pela cidade e volta para a grande rede.',m:'O geógrafo mostra uma globalização que concentra riqueza e deixa territórios para trás.',p:'Lado 2, caminho B',c:'cr'},
 {o:'lutz',a:'José Lutzenberger',b:'Fim do Futuro?',r:'Quem lucra com a praia e joga esgoto nela destrói o próprio negócio.',m:'O ecologista critica a economia que trata a natureza só como fonte de lucro.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Morador fora da conta',d:'O hotel cerca a praia, e o pescador perde a saída do barco.',a:3,p:'Turismo da comunidade',e:[['Pede','que os moradores decidam e administrem a visita ao território'],['Vantagem','a renda fica no lugar, e a cultura continua viva']]},
 B:{t:'Lucro que vai embora',d:'A diária é cara, mas a camareira só tem salário na temporada.',a:4,p:'Compra feita no lugar',e:[['Pede','que hotéis e agências contratem e comprem de quem vive na região'],['Vantagem','cada visita movimenta a feira, a pesca e o artesanato']]},
 C:{t:'Paisagem gasta',d:'Sem esgoto e sem limite de gente, a praia da foto fica suja.',a:5,p:'Visita com limite',e:[['Pede','que o destino receba só o público que a água e o esgoto suportam'],['Vantagem','o atrativo dura, e o emprego também']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o turismo sustentável seja uma alternativa de desenvolvimento econômico no Brasil, muitos destinos ainda vendem a paisagem até gastá-la.'],
 ['v','De fato, no feriado, uma cachoeira prevista para cem visitantes recebe quinhentos. O barranco cede, a trilha vira lama, e, na semana seguinte, o guia local fica sem passeio e sem renda.'],
 ['a','O barranco caído contraria a lição do geógrafo Aziz Ab’Sáber, em “Os Domínios de Natureza no Brasil”, para quem a paisagem é sempre uma herança, pois cada povo responde pelo uso do lugar recebido.'],
 ['g','Assim, o limite de visitantes não prejudica o turismo, e sim garante a existência da cachoeira no próximo verão.']];
window.TEMA={
 titulo:'Turismo sustentável',selos:['Tema para casa 65','UFGD'],fecho:true,arte:'Mala de viagem vazia, de onde nasce uma paisagem a cada etapa',
 frase:'O <b>turismo sustentável</b> como alternativa de <b>desenvolvimento econômico</b> no Brasil',
 fim:'A viagem deixou o lugar vivo',ganhos:{leu:'O primeiro broto saiu da mala',visto:'A paisagem ganhou mais uma parte'},
 videos:['metade','citou','isso','ademais'],
 textos:['Viajar sem gastar o lugar','Bonito tem hora e limite','Turista demais expulsa morador'],
 numeros:[['28,5 milhões','de visitas foram registradas nas unidades de conservação federais em 2025, um recorde.','Agência Brasil, 09/05/2026',1],
  ['332,5 mil','postos de trabalho foram gerados pelo turismo nessas unidades, em 2025.','Agência Brasil, 09/05/2026',0],
  ['R$ 16','entram no PIB para cada R$ 1 investido no ICMBio, o instituto que cuida dessas áreas.','Agência Brasil, 09/05/2026',1],
  ['9,2 milhões','de chegadas de turistas estrangeiros o Brasil registrou em 2025, um recorde.','Agência Gov, 06/01/2026',0]],
 lenteFrase:'O <b>turismo sustentável</b> como <mark class="m1">alternativa</mark> de <b>desenvolvimento econômico</b> no <mark class="m2">Brasil</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Alternativa” pede que você mostre se o turismo pode mesmo gerar renda sem destruir.'],['Social','Quem é mais afetado?','Moradores, pescadores, guias e artesãos dos destinos turísticos.'],['Emocional','Que valores estão em jogo?','Pertencimento, cuidado com a natureza e trabalho digno.']],
 lados:['A lei já une viagem e cuidado com a natureza','Sem planejamento, o morador perde a casa e a paisagem'],
 lado1:'Lei Geral do Turismo: renda com cuidado',mapaImg:'novela',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
