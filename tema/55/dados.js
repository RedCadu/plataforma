/* Tema 55 · Arte periférica (UFGD). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Fecho e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'berimbau',a:'A capoeira no Código Penal de 1890',b:'Fato histórico',r:'O funk e o rap enfrentam hoje a mesma suspeita.',m:'A capoeira, arte negra e popular, foi tratada como crime antes de virar patrimônio.',p:'Introdução',c:'br',semDe:true},
 {o:'cultura',a:'Constituição Federal',b:'Artigo 216',r:'A cultura nascida na periferia também é patrimônio.',m:'Inclui as formas de expressão no patrimônio cultural brasileiro.',p:'Lado 1',c:'gr'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A livre expressão está na lei e vira censura na prática.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho A',c:'br'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'O artista vira suspeito por causa do lugar de onde vem.',m:'O geógrafo mostra a cidadania mutilada de quem vive em territórios esquecidos.',p:'Lado 2, caminho B',c:'cr'},
 {o:'djamila',a:'Djamila Ribeiro',b:'O que é Lugar de Fala?',r:'Calar o funk e o rap é calar quem raramente é ouvido.',m:'A filósofa defende que grupos historicamente silenciados tenham sua voz reconhecida.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Censura disfarçada',d:'Leis vetam artistas pelo conteúdo das letras.',a:2,p:'Arte livre',e:[['Pede','o arquivamento de leis que vetam artistas pelo gênero musical'],['Vantagem','liberdade de criação']]},
 B:{t:'Suspeita pela origem',d:'O artista é tratado como criminoso por vir da favela.',a:3,p:'Olhar sem preconceito',e:[['Pede','formação antirracista para as forças de segurança'],['Vantagem','fim da suspeita pela origem']]},
 C:{t:'Voz silenciada',d:'O jovem periférico perde seu meio de expressão.',a:4,p:'Palco para a periferia',e:[['Pede','editais culturais nos bairros periféricos'],['Vantagem','voz amplificada']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a Constituição proteja as formas de expressão, a arte periférica ainda é tratada como ameaça no Brasil.'],
 ['v','De fato, um jovem compõe um funk sobre a rua onde mora, com a sirene, a mãe e o amigo perdido. O vídeo faz sucesso, e a prefeitura cancela o show por medo da letra.'],
 ['a','O medo de uma festa mal conhecida contraria a pesquisa de Hermano Vianna, em “O Mundo Funk Carioca”, na qual o baile aparece como espaço de encontro da juventude do subúrbio, e não como sinônimo de violência.'],
 ['g','Assim, no lugar de julgar cada caso, a sociedade condena um ritmo inteiro e silencia quem canta a própria realidade.']];
window.TEMA={
 titulo:'Arte periférica',selos:['Tema da sala 33','UFGD'],fecho:true,arte:'Muro cinza que ganha um painel colorido de laranja a cada etapa',
 frase:'A <b>arte periférica</b> como forma de <b>resistência</b> e os <b>limites</b> entre <b>expressão cultural</b> e <b>criminalização</b>',
 fim:'O muro virou arte',ganhos:{leu:'A primeira parte do muro ganhou cor',visto:'Mais um pedaço do painel'},
 videos:['metade','citou','isso','ademais'],
 textos:['Quem decide o que é apologia','A “Lei Anti-Oruam” se espalha','O funk no topo das paradas','Conteúdo ou censura?','De ameaça a cultura protegida'],
 numeros:[['5 dos 10','artistas mais ouvidos no Spotify no Brasil em 2026 são do funk.','ABC do ABC, 02/12/2026',1,'pessoa',5],
  ['43%','foi a alta das operações contra bailes funk em quatro cidades do ABC paulista, de janeiro a agosto de 2026, em relação a 2025.','Diário do Grande ABC, 19/09/2026',0],
  ['49,3%','dos recursos do primeiro ciclo da Política Nacional Aldir Blanc, em estados, Distrito Federal e capitais, foram para ações afirmativas, como cotas.','Ministério da Cultura, na Agência Gov, 12/05/2026',1],
  ['44,6%','dos trabalhadores da cultura estavam na informalidade em 2024.','IBGE, na Agência Brasil, 12/12/2025',0]],
 lenteFrase:'A <mark class="m2">arte periférica</mark> como forma de <b>resistência</b> e os <mark class="m1">limites</mark> entre <b>expressão cultural</b> e <b>criminalização</b>',
 lentes:[['Cognitivo','O que a frase pede?','Definir limites: onde termina a expressão cultural e onde começa o crime.'],['Social','Quem é mais afetado?','Jovens negros e periféricos, artistas e público do funk, do rap e do trap.'],['Emocional','Que valores estão em jogo?','Liberdade, identidade e respeito.']],
 lados:['A arte periférica já é reconhecida como cultura','A arte da periferia segue sob suspeita'],
 lado1:'Constituição: a expressão é patrimônio',mapaImg:'berimbau',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
