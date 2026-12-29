/* Tema 88 · Línguas indígenas (UFGD, para casa 58). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'quaresma',a:'Lima Barreto',b:'Triste Fim de Policarpo Quaresma',r:'O país ainda ri de quem leva as línguas indígenas a sério.',m:'No romance, Policarpo pede a adoção do tupi como língua oficial e vira motivo de piada.',p:'Introdução',c:'br'},
 {o:'escola',a:'O Diretório dos Índios',b:'Lei do Brasil colônia',r:'O silêncio de tantas línguas começou com uma imposição.',m:'No século 18, a norma obrigou o uso do português nas povoações indígenas.',p:'Introdução',c:'la',semDe:true},
 {o:'cultura',a:'Inventário Nacional da Diversidade Linguística',b:'Línguas como patrimônio',r:'O país já pode reconhecer uma língua como bem cultural.',m:'O inventário registra as línguas faladas no Brasil e concede o título de Referência Cultural Brasileira.',p:'Lado 1',c:'gr'},
 {o:'krenak',a:'Ailton Krenak',b:'Ideias para Adiar o Fim do Mundo',r:'O riso do colega empurra o jovem para uma língua só.',m:'O pensador critica uma civilização que oferece a todos o mesmo modelo de vida e a mesma língua.',p:'Lado 2, caminho A',c:'br'},
 {o:'eclea',a:'Ecléa Bosi',b:'Memória e Sociedade',r:'Quando o avô não tem ouvinte, a língua perde o futuro.',m:'A psicóloga mostra os velhos como guardiões da memória, em uma sociedade sem tempo para ouvi-los.',p:'Lado 2, caminho B',c:'cr'},
 {o:'chaui',a:'Marilena Chauí',b:'Brasil: Mito Fundador',r:'A ideia de um país de uma língua só apaga os outros povos.',m:'A filósofa critica a imagem de um Brasil unido e sem conflitos, que esconde as divisões reais.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Vergonha de falar',d:'A jovem guarani troca a própria língua pelo português, por medo do riso.',a:3,p:'Língua com orgulho',e:[['Pede','o ensino das línguas indígenas da região também nas escolas da cidade'],['Vantagem','o colega que ria passa a conhecer e a respeitar']]},
 B:{t:'Só os avós falam',d:'O avô conta a história em terena, e o neto já não entende.',a:4,p:'Avós na sala de aula',e:[['Pede','a contratação dos falantes mais velhos como mestres nas escolas indígenas'],['Vantagem','a língua passa de uma geração a outra']]},
 C:{t:'País de uma língua só',d:'No posto de saúde, ninguém entende a mãe que fala só kaiowá.',a:5,p:'Serviço na língua do povo',e:[['Pede','intérpretes indígenas em postos de saúde, escolas e tribunais'],['Vantagem','a língua ganha uso e respeito fora da aldeia']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a Constituição reconheça as línguas indígenas, a valorização delas como patrimônio cultural imaterial do Brasil ainda depende de poucas vozes.'],
 ['v','De fato, em uma aldeia, a avó chama as plantas do quintal por nomes herdados da mãe. A neta entende, mas responde em português, porque os colegas da cidade riram do sotaque dela.'],
 ['a','A resposta em português mostra como desaparecem línguas estudadas pelo linguista Aryon Rodrigues, para quem o território brasileiro tinha mais de mil delas na chegada dos portugueses, contra menos de duzentas no fim do século passado.'],
 ['g','Assim, quando a neta se cala, some junto com a palavra o conhecimento guardado sobre a planta.']];
window.TEMA={
 titulo:'Línguas indígenas',selos:['Tema para casa 58','UFGD'],fecho:true,arte:'Árvore seca, que ganha folhas em forma de balões de fala a cada etapa',
 frase:'A <b>valorização</b> das <b>línguas indígenas</b> como <b>patrimônio cultural imaterial</b> do <b>Brasil</b>',
 fim:'A árvore voltou a falar',ganhos:{leu:'A primeira folha brotou',visto:'Mais uma folha entrou na conversa'},
 videos:['metade','citou','isso','ademais'],
 textos:['Uma língua morre com um mundo','Uma década para ouvir os povos','Da imposição ao direito à língua'],
 numeros:[['295','línguas indígenas foram identificadas no Brasil pelo Censo de 2022.','IBGE, na Agência Gov, 24/10/2025',1],
  ['28,51%','dos indígenas de 5 anos ou mais falavam uma língua indígena em 2022; em 2010, eram 37,35%.','IBGE, na Agência Gov, 24/10/2025',0],
  ['38.658','pessoas falavam guarani kaiowá em 2022, a segunda língua indígena com mais falantes no país.','IBGE, na Agência Gov, 24/10/2025',1]],
 lenteFrase:'A <mark class="m1">valorização</mark> das <mark class="m2">línguas indígenas</mark> como <b>patrimônio cultural imaterial</b> do <b>Brasil</b>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “valorização” pede o reconhecimento: por que essas línguas merecem cuidado e o que falta para isso.'],['Social','Quem é mais afetado?','Povos indígenas, como os Guarani, os Kaiowá e os Terena, em especial jovens e anciãos.'],['Emocional','Que valores estão em jogo?','Identidade, respeito e memória.']],
 lados:['O Brasil já reconhece línguas como bens culturais','O preconceito e o silêncio ainda calam essas línguas'],
 lado1:'Inventário: a língua é um bem cultural',mapaImg:'quaresma',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
