/* Tema para casa 22 · Bets entre menores (Vestibular). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'A recompensa rápida do jogo prende o adolescente à tela.',m:'No romance, o prazer em doses mantém todos presos e satisfeitos.',p:'Introdução',c:'br'},
 {o:'amado',a:'Jorge Amado',b:'Capitães da Areia',r:'A infância sem proteção agora corre risco pelo celular.',m:'Os meninos do romance crescem nas ruas, expostos a tudo e sem proteção.',p:'Introdução',c:'la'},
 {o:'eca',a:'Estatuto da Criança e do Adolescente',b:'Proteção integral',r:'Proteger o menor inclui afastá-lo do jogo de azar.',m:'O estatuto garante à criança e ao adolescente a proteção integral.',p:'Lado 1',c:'gr'},
 {o:'balanca',a:'Código de Defesa do Consumidor',b:'Publicidade abusiva',r:'Vender aposta como diversão se aproveita de quem é jovem.',m:'Proíbe a publicidade abusiva, como a que se aproveita da falta de experiência da criança.',p:'Lado 2, caminho A',c:'br'},
 {o:'ecadigital',a:'ECA Digital',b:'Proteção de menores na internet',r:'Um clique em “sou maior de idade” não protege ninguém.',m:'A lei obriga as plataformas a proteger crianças e adolescentes no ambiente digital.',p:'Lado 2, caminho B',c:'cr'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A lei proíbe a aposta do menor, e o jogo chegou ao quarto dele.',m:'O jornalista mostra direitos garantidos no papel e ausentes na vida.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Publicidade sem freio',d:'O influenciador mostrava ganho fácil a um público muito jovem.',a:3,p:'Propaganda com limite',e:[['Agente','o Congresso Nacional'],['Ação','garantir em lei a proibição da propaganda de apostas'],['Meio','fiscalização das redes e dos espaços com público jovem'],['Finalidade','que o menor não seja atraído pelo jogo'],['Detalhamento','com punição a influenciadores que divulgarem']]},
 B:{t:'Idade sem checagem',d:'Bastava clicar que era maior de idade para entrar no jogo.',a:4,p:'Idade verificada',e:[['Agente','o Ministério da Fazenda'],['Ação','exigir a verificação real de idade nos pagamentos on-line'],['Meio','checagem por documento e biometria'],['Finalidade','que menores não consigam apostar em sites clandestinos'],['Detalhamento','com bloqueio das contas e dos sites irregulares']]},
 C:{t:'Plataformas sem culpa',d:'Quem lucrou com a aposta do menor não respondeu pelo dano.',a:5,p:'Quem lucra responde',e:[['Agente','a Secretaria de Prêmios e Apostas'],['Ação','responsabilizar as plataformas ilegais de apostas'],['Meio','multas e retirada dos sites do ar'],['Finalidade','que o dano ao menor tenha consequência'],['Detalhamento','com relatórios públicos e ações educativas nas escolas']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei proíba a participação de menores de idade, os jogos eletrônicos de azar continuam ao alcance dos adolescentes, divulgados como diversão nas redes sociais.'],
 ['v','De fato, um menino de doze anos vai ao estádio com a camisa antiga do irmão e o nome de uma casa de apostas no peito. Na semana seguinte, pega o celular do pai e testa a sorte em um site ilegal.'],
 ['a','O peito transformado em cartaz atualiza o poema “Eu, Etiqueta”, de Carlos Drummond de Andrade, sobre a pessoa reduzida a anúncio ambulante, pois o menino divulga, sem perceber, o risco oferecido a ele.'],
 ['g','Assim, a marca continua no peito e na tela, e a proibição da lei perde força a cada gol.']];
window.TEMA={
 titulo:'Bets entre menores',selos:['Tema para casa 22','Vestibular'],arte:'Dados de jogo que viram blocos de montar, um a cada etapa',
 frase:'<b>Riscos</b> dos <b>jogos eletrônicos de azar</b> (bets) entre <b>menores</b>',
 fim:'O jogo voltou a ser brincadeira',ganhos:{leu:'O primeiro dado virou bloco',visto:'Mais um dado virou bloco'},
 videos:['metade','citou','isso','ademais'],
 textos:['Proibido na lei, aberto na tela','Cérebro jovem, risco maior'],
 numeros:[['20,4%','dos alunos do 6º ao 9º ano e do ensino médio disseram já ter feito apostas on-line.','Frente Parlamentar da Educação e Equidade.info, no Diário do Grande ABC, 09/09/2026',1],
  ['9,5%','dos estudantes de até 11 anos disseram já ter feito apostas on-line.','Frente Parlamentar da Educação e Equidade.info, no Diário do Grande ABC, 09/09/2026',0],
  ['53%','dos usuários de internet de 11 a 17 anos tiveram contato com divulgação de jogos de apostas.','TIC Kids Online Brasil, Cetic.br, pesquisa de 2025',1]],
 lenteFrase:'<mark class="m1">Riscos</mark> dos <b>jogos eletrônicos de azar</b> (bets) entre <mark class="m2">menores</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Riscos” pede os perigos: relacione o desenho do jogo à vulnerabilidade do adolescente.'],['Social','Quem é mais afetado?','Menores de idade e suas famílias.'],['Emocional','Que valores estão em jogo?','Proteção, controle de impulsos e futuro.']],
 lados:['O jogo de azar ameaça quem a lei manda proteger','A proteção falha na propaganda, na idade e na cobrança'],
 lado1:'ECA: proteção integral ao menor',mapaImg:'huxley',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
