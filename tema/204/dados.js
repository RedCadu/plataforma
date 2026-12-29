/* Tema para casa 83 · fama e likes. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'truman',a:'Peter Weir',b:'O Show de Truman',r:'Hoje, muita gente transmite a própria vida para uma plateia.',m:'No filme, a vida de Truman é transmitida ao vivo, sem que ele saiba, para milhões de espectadores.',p:'Introdução',c:'br'},
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'O desejo de aparecer também mora em quem ninguém enxerga.',m:'Macabéa sonha em ser estrela de cinema e só atrai os olhares na hora da morte.',p:'Introdução',c:'la'},
 {o:'cadeado',a:'Marco Civil da Internet',b:'Acesso à rede e cidadania',r:'Quem nunca teve microfone ganhou um lugar para falar.',m:'A lei define o acesso à internet como essencial ao exercício da cidadania.',p:'Lado 1',c:'gr'},
 {o:'jacobina',a:'Machado de Assis',b:'O Espelho',r:'Sem curtida, o jovem de hoje também deixa de se enxergar.',m:'No conto, Jacobina só vê a própria imagem nítida no espelho quando veste a farda de alferes.',p:'Lado 2, caminho A',c:'br'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'O trabalho essencial segue invisível enquanto a fama é aplaudida.',m:'O sociólogo mostra uma classe que sustenta o conforto dos outros e não recebe reconhecimento.',p:'Lado 2, caminho B',c:'cr'},
 {o:'bauman',a:'Zygmunt Bauman',b:'Vida para Consumo',r:'Para ser notada, a pessoa passa a se vender como produto.',m:'O sociólogo descreve uma sociedade em que as pessoas são, ao mesmo tempo, consumidoras e mercadorias.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'O valor medido em curtidas',d:'O jovem apaga a foto que recebeu poucas reações.',a:3,p:'Valor sem plateia',e:[['Pede','que a família e a escola reconheçam o jovem pelo que ele é e faz'],['Vantagem','a autoestima deixa de depender do número na tela']]},
 B:{t:'Trabalho sem aplauso',d:'Quem limpa, cozinha e cuida sustenta o país longe da tela.',a:4,p:'Aplauso para quem cuida',e:[['Pede','que a sociedade reconheça com salário e respeito quem faz o país funcionar'],['Vantagem','o mérito volta a pesar mais do que a visibilidade']]},
 C:{t:'A vida vira vitrine',d:'Até o aniversário do filho vira conteúdo para vender.',a:5,p:'Vida fora da vitrine',e:[['Pede','que alguns momentos sejam vividos sem câmera e sem publicação'],['Vantagem','o afeto volta a valer por si, e não pelo alcance']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a internet revele talentos, a fama virou um valor social capaz de trocar o conteúdo pelo aplauso.'],
 ['v','De fato, um jovem visita um asilo, distribui abraços e pede para repetir a cena, porque a primeira gravação ficou escura. Os likes chegam aos milhares, o jovem agradece aos seguidores e não guarda o nome de nenhum morador.'],
 ['a','O abraço repetido para a câmera segue o conselho do pai em “Teoria do Medalhão”, de Machado de Assis, no qual o filho aprende a cuidar da publicidade e a evitar ideias próprias.'],
 ['g','Assim, a curtida mede quem foi visto, mas não diz se havia ali alguma coisa para ver.']];
window.TEMA={
 titulo:'Fama e likes',selos:['Tema para casa 83','UNESP'],fecho:true,arte:'Palco com um refletor, que ilumina mais um trabalhador a cada etapa',
 frase:'Entre likes e aplausos: a <b>fama</b> virou o <b>maior valor social</b>?',
 fim:'O aplauso chegou a todos',ganhos:{leu:'A luz do palco começou a acender',visto:'A luz chegou a mais uma pessoa'},
 videos:['metade','citou','isso','ademais'],
 textos:['Parecer vale mais do que ser','O sonho de ser influenciador','Famoso hoje, esquecido amanhã'],
 numeros:[['14%','dos professores brasileiros ouvidos, sobretudo do 6º ao 9º ano, acham que a profissão é valorizada na sociedade.','OCDE, Talis 2024, na Tribuna do Planalto, 07/10/2025',1],
  ['2,1 milhões','de influenciadores digitais atuam no Brasil. Só em 2025, foram 100 mil a mais.','Influency.me, no Nosso Meio, 13/02/2026',0],
  ['74%','dos consumidores de conteúdo de influenciadores acompanham os criadores todos os dias.','Instituto Qualibest, no Propmark, 14/12/2026',1]],
 lenteFrase:'Entre likes e aplausos: a <mark class="m2">fama</mark> <mark class="m1">virou</mark> o <b>maior valor social</b>?',
 lentes:[['Cognitivo','O que a frase pede?','“Virou” fala de mudança: responda se a fama tomou o lugar de outros valores.'],['Social','Quem é mais afetado?','Jovens que se medem por seguidores e trabalhadores que ninguém aplaude.'],['Emocional','Que valores estão em jogo?','Reconhecimento, mérito, autoestima e solidariedade.']],
 lados:['A internet deu voz e renda a quem era invisível','Os likes passaram a medir o valor das pessoas'],
 lado1:'Marco Civil: internet é cidadania',mapaImg:'truman',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
