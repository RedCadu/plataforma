/* Tema 71 · Fast fashion (UFMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Fecho e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'diabo',a:'David Frankel',b:'O Diabo Veste Prada',r:'A tendência agora muda toda semana, ditada pelo algoritmo.',m:'No filme, a editora explica que até o suéter azul da liquidação foi decidido por poucos no topo da moda.',p:'Introdução',c:'br'},
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'A blusa usada duas vezes vai para o lixo.',m:'No romance, as pessoas aprendem que é melhor jogar fora do que consertar.',p:'Introdução',c:'la'},
 {o:'reciclagem',a:'Política Nacional de Resíduos Sólidos',b:'Responsabilidade compartilhada',r:'A lei abre caminho para recolher e reaproveitar roupas.',m:'Divide a responsabilidade pelo ciclo de vida dos produtos entre todos os envolvidos.',p:'Lado 1',c:'gr'},
 {o:'krenak',a:'Ailton Krenak',b:'Ideias para Adiar o Fim do Mundo',r:'As montanhas de roupa tratam a Terra como estoque infinito.',m:'O pensador indígena critica uma humanidade que trata a Terra como estoque infinito.',p:'Lado 2, caminho A',c:'br'},
 {o:'celular',a:'Ricardo Antunes',b:'O Privilégio da Servidão',r:'A roupa barata esconde quem costura por peça.',m:'O sociólogo mostra como a precarização se espalha pelas cadeias produtivas.',p:'Lado 2, caminho B',c:'cr'},
 {o:'jurandir',a:'Jurandir Freire Costa',b:'O Vestígio e a Aura',r:'A identidade se renova a cada compra exibida nas redes.',m:'O psicanalista analisa o consumo como espetáculo.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Usar duas vezes e jogar fora',d:'A peça rasga ou sai de moda em semanas e acaba no lixo comum.',a:3,p:'Roupa feita para durar',e:[['Pede','que a roupa seja usada, consertada e reaproveitada até o fim'],['Vantagem','menos lixo têxtil']]},
 B:{t:'A costura escondida',d:'A oficina paga por peça, com jornada exaustiva atrás do preço baixo.',a:4,p:'Transparência na etiqueta',e:[['Pede','informação sobre as condições de quem produz cada peça'],['Vantagem','o consumidor escolhe sem financiar a exploração']]},
 C:{t:'Tendência toda semana',d:'O vídeo de compras faz a roupa de ontem parecer velha.',a:5,p:'Estilo sem pressa',e:[['Pede','que a compra deixe de seguir a tendência da semana'],['Vantagem','o guarda-roupa reflete escolha, e não pressão']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a moda barata tenha ampliado o acesso ao consumo, o modelo da fast fashion representa uma ameaça ao meio ambiente.'],
 ['v','De fato, uma jovem compra três blusas na promoção, usa cada uma duas vezes e abre espaço no armário para a coleção seguinte. As peças, feitas para durar pouco, seguem para o lixo comum.'],
 ['a','O descarte sem culpa parte da visão criticada por Ailton Krenak, em “Ideias para Adiar o Fim do Mundo”, na qual a natureza deixa de ser parte da vida e se torna um simples recurso.'],
 ['g','Assim, a liberdade de comprar dura uma semana, enquanto o tecido permanece na terra por gerações.']];
window.TEMA={
 titulo:'Fast fashion',selos:['Tema da sala 32','UFMS'],fecho:true,arte:'Montanha de roupas que diminui e vira peças penduradas a cada etapa',
 frase:'<b>Fast fashion</b>: <b>liberdade de consumo</b> ou <b>ameaça ao meio ambiente</b>?',
 fim:'Só ficou o que se usa',ganhos:{leu:'A montanha diminuiu',visto:'Mais uma roupa saiu da montanha'},
 videos:['metade','citou','isso','ademais'],
 textos:['Roupa feita para durar pouco','Montanhas de roupa no deserto','Encomendas baratas em alta','Um caminhão de roupa por segundo','A taxa das blusinhas'],
 numeros:[['44 kg','de roupas e calçados foram descartados, em média, por residência brasileira em 2024.','S2F Partners, no Mercado & Consumo, 03/04/2025',1],
  ['20%','dos resíduos têxteis descartados no Brasil são absorvidos pela reciclagem.','Sebrae, na CartaCapital, 05/09/2025',0],
  ['18%','dos brasileiros compram roupas ao menos uma vez por mês.','Pesquisa da Globo, no E-Commerce Brasil, 17/09/2025',1],
  ['Cerca de 40%','da geração Z no Brasil comprou em brechós ou canais de revenda em 2024.','Globo Ads, na Central do Varejo, 01/09/2026',0]],
 lenteFrase:'<b>Fast fashion</b>: <b>liberdade de consumo</b> <mark class="m1">ou</mark> <b>ameaça</b> ao <mark class="m2">meio ambiente</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','Uma resposta: a palavra “ou” põe o acesso à roupa diante do lixo têxtil.'],['Social','Quem é mais afetado?','Quem costura em oficinas precárias e quem recebe o lixo das roupas.'],['Emocional','Que valores estão em jogo?','Liberdade, responsabilidade e o valor do que se veste.']],
 lados:['A moda rápida ampliou o acesso à roupa','A moda descartável tem custo ambiental e humano'],
 lado1:'Resíduos Sólidos: todos cuidam do descarte',mapaImg:'diabo',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
