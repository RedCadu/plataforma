/* Tema 67 · Cigarro eletrônico (UFMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Fecho e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'cavalo',a:'O Cavalo de Troia',b:'Mitologia grega',r:'Os sabores doces do vape escondem doses altas de nicotina.',m:'Os gregos entregam aos troianos um presente bonito, com soldados escondidos dentro.',p:'Introdução',c:'br',semDe:true},
 {o:'fumar',a:'Jason Reitman',b:'Obrigado por Fumar',r:'Hoje a dúvida vem embalada como “alternativa menos nociva”.',m:'No filme, um porta-voz da indústria do tabaco usa a dúvida para defender o cigarro diante do público.',p:'Introdução',c:'la'},
 {o:'antifumo',a:'Lei Antifumo',b:'Ambientes fechados sem fumo',r:'A lei tornou o cigarro menos aceito e protegeu quem não fuma.',m:'Proíbe o fumo em ambientes coletivos fechados em todo o país.',p:'Lado 1',c:'gr'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'O vape é vendido ao jovem como acessório da moda.',m:'O geógrafo mostra como a publicidade das grandes empresas fabrica o desejo de consumo.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A proibição está no papel, e o vape segue à venda para adolescentes.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'jurandir',a:'Jurandir Freire Costa',b:'O Vestígio e a Aura',r:'O vape exibido na festa vira parte da imagem do jovem.',m:'O psicanalista analisa a moral do espetáculo, em que a identidade se constrói pela imagem.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Sabor de fruta, dose de nicotina',d:'Sabor de morango e cara de pen drive fazem o vape parecer acessório.',a:3,p:'Informação no lugar do disfarce',e:[['Pede','que o jovem conheça os riscos escondidos atrás dos sabores'],['Vantagem','a escolha deixa de ser manipulada']]},
 B:{t:'Proibido, mas à venda',d:'O vape chega ao jovem por tabacarias, aplicativos de entrega e redes.',a:4,p:'Proibição que funcione',e:[['Pede','que a venda ilegal seja de fato interrompida'],['Vantagem','o produto deixa de chegar às mãos dos adolescentes']]},
 C:{t:'Fumaça para pertencer',d:'Na festa e no intervalo, quem recusa o vape se sente de fora.',a:5,p:'Pertencer sem fumaça',e:[['Pede','que escola e família ofereçam outras formas de pertencimento'],['Vantagem','recusar o vape deixa de isolar']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o Brasil seja referência no combate ao cigarro, o consumo do vape recoloca a nicotina na rotina dos jovens.'],
 ['v','De fato, no intervalo da escola, o aparelho colorido passa de mão em mão, com cheiro de morango. Quem recusa fica fora da roda, e quem aceita, em poucas semanas, não passa uma aula sem ele.'],
 ['a','O desejo de entrar na roda ilustra a crítica de Milton Santos, em “Por uma Outra Globalização”, às empresas capazes de produzir o consumidor antes do produto, pois a indústria vende primeiro a aceitação e só depois a nicotina.'],
 ['g','Assim, o jovem acredita comprar um lugar na turma e leva para casa a dependência.']];
window.TEMA={
 titulo:'Cigarro eletrônico',selos:['Tema da sala 20','UFMS'],fecho:true,arte:'Pulmões cobertos de fumaça, que ficam limpos a cada etapa',
 frase:'Os <b>impactos</b> do consumo de <b>cigarros eletrônicos</b> entre os <b>jovens brasileiros</b>',
 fim:'O ar está limpo',ganhos:{leu:'A fumaça começou a sair',visto:'A fumaça diminuiu mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['O que é o vape','Vendido como inofensivo','A experimentação disparou','Vape não substitui o cigarro','Proibido, mas fácil de achar'],
 numeros:[['76,3%','dos adolescentes brasileiros que experimentaram o vape continuam a usar o aparelho.','Lenad III, na Pesquisa FAPESP, agosto de 2025',1],
  ['179.640','cigarros eletrônicos foram apreendidos pela Receita Federal em Mato Grosso do Sul em 2025.','Receita Federal, no Midiamax, 28/11/2026',0],
  ['8,7%','dos adolescentes de 14 a 17 anos tinham usado cigarro eletrônico no último ano, em pesquisa feita de 2022 a 2024.','Lenad III, da Unifesp, em A Gazeta, 17/06/2025',1],
  ['15 milhões','de adolescentes de 13 a 15 anos, no mínimo, já usam cigarros eletrônicos no mundo.','OMS, na página da OPAS, 06/10/2025',0]],
 lenteFrase:'Os <mark class="m1">impactos</mark> do consumo de <b>cigarros eletrônicos</b> entre os <mark class="m2">jovens brasileiros</mark>',
 lentes:[['Cognitivo','O que a frase pede?','Mostrar os efeitos da volta da nicotina sobre a juventude.'],['Social','Quem é mais afetado?','Adolescentes e jovens, sobretudo meninas e alunos da rede pública.'],['Emocional','Que valores estão em jogo?','Cuidado com a saúde, pertencimento ao grupo e a ilusão do risco inofensivo.']],
 lados:['O Brasil é referência no combate ao cigarro','O vape trouxe a nicotina de volta aos jovens'],
 lado1:'Lei Antifumo: menos fumaça nos espaços coletivos',mapaImg:'cavalo',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
