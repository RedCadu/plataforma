/* Tema para casa 80 · ressurreição digital (UNESP). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'orfeu',a:'Orfeu e Eurídice',b:'Mitologia grega',r:'Orfeu também tentou trazer de volta quem amava, e a perdeu de novo.',m:'Orfeu desce ao mundo dos mortos para buscar Eurídice, olha para trás antes da hora e a perde para sempre.',p:'Introdução',c:'br',semDe:true},
 {o:'ela',a:'Spike Jonze',b:'Ela',r:'Uma voz pode consolar e, ao mesmo tempo, afastar dos vivos.',m:'No filme, um homem solitário se apaixona pela voz de um sistema de inteligência artificial.',p:'Introdução',c:'la'},
 {o:'lgpd',a:'Código Civil',b:'Direitos da personalidade',r:'A família já pode defender a imagem de quem morreu.',m:'A lei protege o nome e a imagem de cada pessoa e permite à família defendê-los depois da morte.',p:'Lado 1',c:'gr'},
 {o:'platao',a:'Platão',b:'O Mito da Caverna',r:'A cópia da voz é a sombra tomada pela pessoa.',m:'No mito, prisioneiros veem sombras na parede da caverna e acreditam que elas são a realidade.',p:'Lado 2, caminho A',c:'br'},
 {o:'zuboff',a:'Shoshana Zuboff',b:'A Era do Capitalismo de Vigilância',r:'Até a mensagem de quem morreu vira matéria-prima.',m:'A autora mostra como as empresas transformam a experiência humana em dado e em lucro.',p:'Lado 2, caminho B',c:'cr'},
 {o:'eclea',a:'Ecléa Bosi',b:'Memória e Sociedade',r:'Lembrar é trabalho dos vivos, e não resposta pronta da máquina.',m:'A autora mostra que lembrar não é reviver, e sim refazer o passado com os olhos de hoje.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Sombra no lugar da pessoa',d:'A viúva recusa visitas para conversar com o avatar.',a:3,p:'Ajuda com hora para acabar',e:[['Pede','que o uso no luto tenha acompanhamento de um profissional e um fim combinado'],['Vantagem','a pessoa se despede e volta à convivência com os vivos']]},
 B:{t:'Saudade como negócio',d:'A empresa cobra assinatura para manter a voz do pai no ar.',a:4,p:'Luto fora do mercado',e:[['Pede','que a voz e a imagem de quem morreu não sirvam para vender'],['Vantagem','a saudade da família deixa de ser fonte de lucro']]},
 C:{t:'Memória inventada',d:'O programa cria frases que a avó nunca disse.',a:5,p:'Lembrança verdadeira',e:[['Pede','que a família guarde fotos, cartas e histórias reais, contadas em conjunto'],['Vantagem','quem morreu é lembrado como foi, e não como a máquina imagina']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a ressurreição digital pareça uma ajuda terapêutica, conversar todos os dias com uma cópia pode levar à alienação.'],
 ['v','De fato, um rapaz paga por um programa com a voz da mãe e conversa com ela todas as noites. A máquina diz frases nunca ditas, e ele adia, mais uma vez, a visita ao cemitério.'],
 ['a','A visita adiada se afasta do poema “Ausência”, de Carlos Drummond de Andrade, no qual a pessoa perdida passa a existir dentro de quem ficou, pois a saudade verdadeira não precisa de imitação.'],
 ['g','Assim, a tecnologia prende o filho a um som, e só o tempo devolve a mãe, já transformada em lembrança.']];
window.TEMA={
 titulo:'Ressurreição digital',selos:['Tema para casa 80','UNESP'],fecho:true,arte:'Tela partida em quadradinhos, que vira um porta-retrato a cada etapa',
 frase:'<b>Ressurreição digital</b>: <b>ajuda terapêutica</b> ou <b>alienação</b>?',
 fim:'A lembrança voltou para a moldura',ganhos:{leu:'O primeiro pedaço virou foto',visto:'Mais um pedaço da foto no lugar'},
 videos:['metade','citou','isso','ademais'],
 textos:['A cantora que voltou no anúncio','O robô que imita quem morreu','O luto precisa de tempo'],
 numeros:[['54%','dos usuários de inteligência artificial no Brasil tratam de sentimentos e emoções com ela.','Cetic.br, no TNH1, 31/08/2026',1],
  ['39 milhões','de seguidores acompanham o perfil de Marília Mendonça, mantido pela família depois da morte da cantora.','Agência Senado, 27/03/2026',0],
  ['US$ 4,03 bilhões','é o valor estimado, em 2026, do mercado mundial de aconselhamento no luto, presencial e on-line.','The Business Research Company, relatório de 2026',1]],
 lenteFrase:'<mark class="m2">Ressurreição digital</mark>: <b>ajuda terapêutica</b> <mark class="m1">ou</mark> <b>alienação</b>?',
 lentes:[['Cognitivo','O que a frase pede?','“Ou” pede uma posição: a cópia digital ajuda no luto ou afasta da realidade?'],['Social','Quem é mais afetado?','Famílias em luto e pessoas mortas que não puderam consentir.'],['Emocional','Que valores estão em jogo?','Saudade, respeito à memória e aceitação da perda.']],
 lados:['Com limites, a tecnologia pode consolar','A cópia pode afastar da vida e virar negócio'],
 lado1:'Código Civil: a imagem de quem morreu tem defesa',mapaImg:'orfeu',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
