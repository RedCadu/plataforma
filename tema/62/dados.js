/* Tema 62 · Solidão hiperconectada (UFMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'garcia',a:'Gabriel García Márquez',b:'Cem Anos de Solidão',r:'Como os Buendía, dá para viver rodeado de gente e sozinho.',m:'No romance, os Buendía vivem juntos em Macondo, mas cada um fica preso ao próprio isolamento.',p:'Introdução',c:'br'},
 {o:'ela',a:'Spike Jonze',b:'Ela',r:'A voz da máquina ocupa o lugar do vínculo com as pessoas.',m:'No filme, o protagonista se apaixona por uma inteligência artificial e troca as pessoas pela voz da máquina.',p:'Introdução',c:'la'},
 {o:'cadeado',a:'Marco Civil da Internet',b:'Acesso à rede e cidadania',r:'A lei reconhece a internet como espaço legítimo de convivência.',m:'A lei define o acesso à internet como essencial ao exercício da cidadania.',p:'Lado 1',c:'gr'},
 {o:'dunker',a:'Christian Dunker',b:'Reinvenção da Intimidade',r:'O contato virou rotina, e o vínculo desapareceu.',m:'O psicanalista analisa como as relações digitais mudaram o modo de se vincular.',p:'Lado 2, caminho A',c:'br'},
 {o:'eclea',a:'Ecléa Bosi',b:'Memória e Sociedade',r:'O idoso que envelhece sozinho tem a experiência descartada.',m:'A psicóloga mostra como a sociedade descarta a experiência dos velhos.',p:'Lado 2, caminho B',c:'cr'},
 {o:'sodre',a:'Muniz Sodré',b:'Antropológica do Espelho',r:'O jovem passa a se medir pela imagem editada dos outros.',m:'O sociólogo descreve uma vida vivida pela mídia.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Curtida no lugar de conversa',d:'Há centenas de contatos e ninguém para ouvir numa hora difícil.',a:3,p:'Presença que volta a contar',e:[['Pede','que o encontro real recupere espaço em casa, na escola e no trabalho'],['Vantagem','as amizades ganham profundidade']]},
 B:{t:'Isolados dentro de casa',d:'O jovem no quarto e o idoso sozinho passam dias sem conversar.',a:4,p:'Ninguém esquecido em casa',e:[['Pede','que jovens e idosos isolados encontrem espaços de convivência perto de casa'],['Vantagem','o vínculo protege a saúde mental']]},
 C:{t:'A vitrine da vida alheia',d:'Nas redes, todos parecem estar juntos, menos quem está olhando.',a:5,p:'Menos vitrine, mais vida',e:[['Pede','que as redes deixem de ser medida de valor pessoal'],['Vantagem','o jovem se aproxima dos outros sem se comparar']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a internet aproxime pessoas distantes, a solidão avança na sociedade contemporânea, até entre os mais conectados.'],
 ['v','De fato, as mensagens chegam o dia inteiro, mas a conversa perde espaço dentro de casa. O avô almoça ao lado dos netos, cada um olha para a própria tela, e a história dele fica sem ouvinte.'],
 ['a','A história sem ouvinte revela o abandono estudado por Ecléa Bosi, em “Memória e Sociedade”, pois os mais velhos precisam de ouvidos atentos e, mesmo em família, acabam empurrados para a margem.'],
 ['g','Assim, sem alguém disposto a escutar, a casa cheia de telas vira uma ilha, e a conexão deixa de ser companhia.']];
window.TEMA={
 titulo:'Solidão hiperconectada',selos:['Tema da sala 5','UFMS'],fecho:true,arte:'Ilhas com pessoas sozinhas, ligadas por uma ponte a cada etapa',
 frase:'<b>Hiperconectados</b> e <b>sozinhos</b>: a <b>solidão</b> na <b>sociedade contemporânea</b>',
 fim:'Todas as ilhas se ligaram',ganhos:{leu:'A primeira ponte ligou duas ilhas',visto:'Mais uma ponte entre as ilhas'},
 videos:['metade','citou','isso','ademais'],
 textos:['Sozinho não é o mesmo que isolado','A solidão virou problema mundial','A amizade protege a saúde','A IA como companhia','Conviver é um direito'],
 numeros:[['95,6%','dos usuários de internet de 10 anos ou mais acessam a rede todos os dias no Brasil.','IBGE, 02/07/2026',1],
  ['19,7%','dos lares brasileiros tinham só um morador em 2025. Em 2012, eram 12,2%.','IBGE, na Agência Brasil, 17/04/2026',0],
  ['26,1%','dos estudantes de 13 a 17 anos sentem que ninguém se preocupa com eles.','IBGE, PeNSE 2024',1],
  ['1 em cada 10','brasileiros ouvidos em pesquisa on-line usa a inteligência artificial como amigo ou conselheiro.','Talk Inc., na CNN Brasil, 22/09/2024',0,'pessoa',1,10]],
 lenteFrase:'<mark class="m2">Hiperconectados</mark> <mark class="m1">e</mark> <b>sozinhos</b>: a <b>solidão</b> na sociedade contemporânea',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “e” une os opostos: mostre por que estar on-line não é estar acompanhado.'],['Social','Quem é mais afetado?','Jovens que trocam o encontro pela tela e idosos que vivem sozinhos.'],['Emocional','Que valores estão em jogo?','Pertencimento, empatia e o valor da presença real.']],
 lados:['A conexão digital aproxima quem está longe','A conexão permanente não garante vínculo'],
 lado1:'Marco Civil: a rede como convivência',mapaImg:'garcia',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
