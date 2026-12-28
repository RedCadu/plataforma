/* Tema 58 · Direitos dos povos indígenas (UEMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'marcal',a:'Marçal de Souza',b:'A denúncia de Marçal ao papa',r:'Lideranças Kaiowá ainda morrem à espera da demarcação.',m:'O líder Guarani denunciou ao papa, em 1980, a invasão das terras indígenas. Foi assassinado em 1983, em Mato Grosso do Sul.',p:'Introdução',c:'br',semDe:true},
 {o:'itamar',a:'Itamar Vieira Junior',b:'Torto Arado',r:'Quem cuida da terra nem sempre tem direito a ela.',m:'No romance, famílias trabalham a terra por gerações sem poder possuí-la.',p:'Introdução',c:'la'},
 {o:'cesto',a:'Lei da História e Cultura Indígena',b:'Ensino obrigatório na escola',r:'A escola já tem o dever de combater o preconceito.',m:'Torna obrigatório o ensino da história e da cultura indígena nas escolas.',p:'Lado 1',c:'gr'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'O direito à terra está na lei e não chega à aldeia.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho A',c:'br'},
 {o:'krenak',a:'Ailton Krenak',b:'Ideias para Adiar o Fim do Mundo',r:'Sem terra, o indígena fica fora do clube e cai no trabalho degradante.',m:'O pensador mostra a humanidade como um clube fechado, que exclui povos inteiros.',p:'Lado 2, caminho B',c:'cr'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'Quem espera a demarcação sob ameaça tem a cidadania mutilada.',m:'O geógrafo mostra a cidadania mutilada de quem vive em territórios esquecidos.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Confinamento',d:'Famílias vivem em reservas superlotadas, sem espaço para plantar.',a:3,p:'Terra para viver',e:[['Pede','a conclusão das demarcações em Mato Grosso do Sul'],['Vantagem','o fim do confinamento']]},
 B:{t:'Trabalho precário',d:'Sem terra, muitos vão para fazendas e usinas em condições degradantes.',a:4,p:'Trabalho digno',e:[['Pede','fiscalização nas fazendas e usinas do estado'],['Vantagem','o fim da exploração']]},
 C:{t:'Conflito e morte',d:'A demora nas demarcações acirra a violência no campo.',a:5,p:'Paz no campo',e:[['Pede','proteção às comunidades em conflito'],['Vantagem','menos violência']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a Constituição reconheça o direito à terra, muitos povos indígenas de Mato Grosso do Sul ainda esperam pela demarcação.'],
 ['v','De fato, em reservas superlotadas, falta espaço para a roça, e o jovem kaiowá sai cedo para trabalhar em lavouras distantes, longe da língua e da família.'],
 ['a','A falta de espaço não surgiu por acaso, pois resulta do confinamento descrito pelo historiador Antonio Brand, processo de concentração dos Guarani e Kaiowá em pequenas áreas, depois da ocupação do território por fazendas.'],
 ['g','Assim, sem a terra, o direito permanece no papel, e os desdobramentos recaem sobre o trabalho, a cultura e a vida de quem espera.']];
window.TEMA={
 titulo:'Povos indígenas em MS',selos:['Tema da sala 18','UEMS'],fecho:true,arte:'Trançado de fibras em volta da terra, que se completa a cada etapa',
 frase:'A <b>efetivação dos direitos</b> dos <b>povos indígenas</b> em <b>Mato Grosso do Sul</b> e seus <b>desdobramentos</b>',
 fim:'O trançado está completo',ganhos:{leu:'A primeira fibra foi trançada',visto:'Mais uma volta no trançado'},
 videos:['metade','citou','isso','ademais'],
 textos:['Quem define a identidade indígena','A terra é um direito originário','Muita gente em pouca terra','A demora que alimenta o conflito','Presença em todo o estado'],
 numeros:[['1 em cada 10','vagas de graduação da UEMS é reservada a estudantes indígenas.','Observatório da Cidadania de MS, na UFMS, 2026',1,'pessoa',1,10],
  ['59%','dos indígenas de MS vivem em terras indígenas. Os outros 41% moram fora delas.','IBGE, Censo 2022',0],
  ['205 dos 363','indígenas resgatados do trabalho escravo no Brasil em 11 anos, a partir de 2013, eram de MS.','Ministério do Trabalho, no Brasil de Fato, 07/05/2024',1],
  ['139 etnias','e 48 línguas indígenas estão presentes em MS.','IBGE, Censo 2022, no Correio do Estado, 26/10/2025',0]],
 lenteFrase:'A <mark class="m1">efetivação</mark> dos <b>direitos</b> dos <mark class="m2">povos indígenas</mark> em Mato Grosso do Sul e seus <b>desdobramentos</b>',
 lentes:[['Cognitivo','O que a frase pede?','“Efetivação” pede o direito cumprido, e “desdobramentos”, o que acontece quando ele falta.'],['Social','Quem é mais afetado?','Os povos Guarani, Kaiowá e Terena de Mato Grosso do Sul.'],['Emocional','Que valores estão em jogo?','Dignidade, território e justiça.']],
 lados:['MS já tem políticas de efetivação dos direitos','O direito não cumprido tem desdobramentos graves'],
 lado1:'Lei: história e cultura indígena na escola',mapaImg:'marcal',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
