/* Tema 63 · Exposição infantil nas redes (UFMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'truman',a:'Peter Weir',b:'O Show de Truman',r:'Hoje, muitos bebês têm a vida exibida antes de aprender a falar.',m:'No filme, Truman cresce sem saber que a sua vida é transmitida ao vivo para milhões de espectadores.',p:'Introdução',c:'br'},
 {o:'album',a:'O álbum de família',b:'As fotos guardadas em casa',semDe:true,r:'O álbum íntimo virou um feed aberto a desconhecidos.',m:'Durante gerações, as fotos da infância ficavam guardadas em álbuns, vistas só por parentes e amigos.',p:'Introdução',c:'la'},
 {o:'eca',a:'Estatuto da Criança e do Adolescente',b:'Convivência familiar',r:'A lei reconhece o valor do afeto dos pais.',m:'O estatuto garante à criança o direito de crescer no seio da família, com convivência familiar e comunitária.',p:'Lado 1',c:'gr'},
 {o:'zuboff',a:'Shoshana Zuboff',b:'A Era do Capitalismo de Vigilância',r:'Cada foto alimenta um perfil que a criança nunca autorizou.',m:'A autora mostra que as plataformas transformam a experiência humana em dados à venda.',p:'Lado 2, caminho A',c:'br'},
 {o:'celular',a:'Ricardo Antunes',b:'O Privilégio da Servidão',r:'Com gravação, meta e contrato, a infância vira trabalho invisível.',m:'O sociólogo mostra como a era digital cria novas formas de trabalho invisível.',p:'Lado 2, caminho B',c:'cr'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A imagem da criança tem proteção no papel, e não nas redes.',m:'O jornalista denuncia direitos que só existem no papel e não chegam à vida.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Pegada digital sem consentimento',d:'A foto no banho e a birra ficam on-line e acompanham o filho.',a:3,p:'A imagem pertence à criança',e:[['Pede','que a família pense no filho adulto antes de publicar'],['Vantagem','a criança cresce sem um passado exposto']]},
 B:{t:'Infância que vira negócio',d:'A criança tem rotina de gravações, meta de seguidores e contrato.',a:4,p:'Infância fora da vitrine',e:[['Pede','limites ao lucro com a imagem infantil'],['Vantagem','a criança volta a brincar, e não a trabalhar']]},
 C:{t:'Imagem nas mãos erradas',d:'Fotos comuns são copiadas e revelam a escola, a rotina e o endereço.',a:5,p:'Proteção antes do clique',e:[['Pede','cuidado com o que revela a rotina e o corpo da criança'],['Vantagem','o afeto é compartilhado sem expor ao perigo']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora registrar a infância seja um gesto de afeto, a exposição nas redes sociais viola a privacidade de uma criança sem idade para consentir.'],
 ['v','De fato, a foto no banho, a birra no mercado e o uniforme da escola ficam à vista de desconhecidos. Anos depois, o adolescente encontra na rede um passado escolhido por outra pessoa.'],
 ['a','Esse passado fora do controle do filho também dá lucro, como explica Shoshana Zuboff, em “A Era do Capitalismo de Vigilância”, pois as plataformas usam como matéria-prima cada foto publicada pela família.'],
 ['g','Assim, o carinho dos pais entrega às empresas uma história que pertence à criança.']];
window.TEMA={
 titulo:'Exposição infantil',selos:['Tema da sala 8','UFMS'],fecho:true,arte:'Celular com um ursinho na tela, que ganha uma cortina de proteção a cada etapa',
 frase:'<b>Exposição infantil</b> nas <b>redes sociais</b>: <b>afeto compartilhado</b> ou <b>violação da privacidade</b>?',
 fim:'A infância está protegida',ganhos:{leu:'A cortina começou a fechar',visto:'A cortina fechou mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['O que é sharenting','O vídeo que parou o país','Expostos mesmo sem ter perfil','Foto de hoje, golpe no futuro','O que o ECA Digital exige'],
 numeros:[['Metade','dos pais de menores de 18 anos no Brasil publicou o rosto do filho antes de ele completar 3 anos.','Norton, no Hardware.com.br, 26/08/2026',1,'pessoa',5,10],
  ['Mais de 80%','das crianças de países ocidentais têm presença on-line antes dos 2 anos.','UniCesumar, em O Povo, 13/04/2025',0],
  ['63.214','denúncias de imagens de abuso e exploração sexual infantil na internet chegaram à SaferNet em 2025.','SaferNet, na Agência Brasil, 10/02/2026',1],
  ['44%','das crianças de 0 a 2 anos já usavam a internet no Brasil em 2024. Em 2015, eram 9%.','Cetic.br, na Agência Brasil, 11/02/2025',0]],
 lenteFrase:'Exposição <mark class="m2">infantil</mark> nas redes sociais: <b>afeto compartilhado</b> <mark class="m1">ou</mark> <b>violação da privacidade</b>?',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “ou” pede uma posição: mostre onde o carinho vira exposição.'],['Social','Quem é mais afetado?','Bebês e crianças sem idade para consentir e filhos de influenciadores.'],['Emocional','Que valores estão em jogo?','Proteção, intimidade e respeito à criança como sujeito de direitos.']],
 lados:['A família compartilha afeto e memória','A criança é exposta sem poder consentir'],
 lado1:'ECA: o direito à convivência familiar',mapaImg:'truman',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
