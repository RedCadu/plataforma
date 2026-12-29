/* Tema 90 · Neurodivergentes no trabalho (UFGD, para casa 60). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'alienista',a:'Machado de Assis',b:'O Alienista',r:'Quem foge do padrão ainda é visto como problema.',m:'No conto, o médico Simão Bacamarte interna quem não cabe na sua ideia de normal.',p:'Introdução',c:'br'},
 {o:'engrenagem',a:'Charles Chaplin',b:'Tempos Modernos',r:'O trabalho ainda pede de todos o mesmo ritmo e o mesmo jeito.',m:'No filme, o operário precisa seguir a velocidade da máquina até perder o controle.',p:'Introdução',c:'la'},
 {o:'acesso',a:'Lei Brasileira de Inclusão',b:'Trabalho acessível',r:'A lei já garante um ambiente de trabalho aberto às diferenças.',m:'A lei assegura à pessoa com deficiência um trabalho de livre escolha, em ambiente acessível e inclusivo.',p:'Lado 1',c:'gr'},
 {o:'goffman',a:'Erving Goffman',b:'Estigma',r:'Um único traço esconde o talento do candidato.',m:'O sociólogo mostra como uma marca vista como defeito passa a definir a pessoa inteira.',p:'Lado 2, caminho A',c:'br'},
 {o:'diniz',a:'Debora Diniz',b:'O que é Deficiência',r:'A barreira está no escritório, e não na pessoa.',m:'A antropóloga mostra que a deficiência também nasce de uma sociedade despreparada para a diversidade.',p:'Lado 2, caminho B',c:'cr'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A vaga existe na lei, e a carreira não sai do papel.',m:'O jornalista mostra direitos garantidos por escrito e negados na vida diária.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Entrevista que elimina',d:'O candidato desvia o olhar e perde a vaga, mesmo com o teste perfeito.',a:3,p:'Seleção pelo trabalho',e:[['Pede','tarefas práticas no lugar da entrevista tradicional'],['Vantagem','a empresa avalia a competência, e não o jeito de olhar']]},
 B:{t:'Escritório de um jeito só',d:'Luz forte, barulho e ordens vagas esgotam o funcionário.',a:4,p:'Ambiente ajustado',e:[['Pede','instruções por escrito, fones contra ruído e horário flexível'],['Vantagem','o profissional trabalha bem e com saúde']]},
 C:{t:'Vaga sem carreira',d:'O contratado passa anos na mesma função, sem promoção.',a:5,p:'Carreira de verdade',e:[['Pede','metas de promoção e chefias preparadas, além da contratação'],['Vantagem','a vaga vira carreira']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei reserve vagas, a inclusão de pessoas neurodivergentes no mercado de trabalho ainda termina na assinatura do contrato.'],
 ['v','De fato, um analista autista, rápido com números, é colocado em uma sala com vinte telefones e luz forte. As instruções chegam aos gritos, ele erra, e o chefe conclui pela falta de perfil.'],
 ['a','O erro provocado pelo barulho dá razão a Romeu Sassaki, em “Inclusão”, para quem a sociedade deve se adaptar às pessoas, pois um fone de ouvido e uma ordem escrita resolveriam o problema.'],
 ['g','Assim, a empresa perde o talento contratado e culpa o funcionário por uma barreira criada por ela.']];
window.TEMA={
 titulo:'Neurodivergentes no trabalho',selos:['Tema para casa 60','UFGD'],fecho:true,arte:'Porta de escritório estreita e de um só formato, que se alarga a cada etapa',
 frase:'O <b>desafio</b> da <b>inclusão</b> de <b>pessoas neurodivergentes</b> no <b>mercado de trabalho</b>',
 fim:'A porta serve para todos',ganhos:{leu:'A porta abriu uma fresta',visto:'A porta ficou mais larga'},
 videos:['metade','citou','isso','ademais'],
 textos:['Diferença não é defeito','O autismo entrou na conta do país','Cota cumprida, inclusão pendente'],
 numeros:[['76%','dos trabalhadores com deficiência ou neurodivergentes ouvidos já passaram por alguma situação de capacitismo.','Talento Incluir e Pacto Global da ONU, na Folha de Pernambuco, 20/11/2026',1],
  ['67%','dos profissionais com deficiência ou neurodivergentes ouvidos nunca foram promovidos no emprego atual.','Radar da Inclusão 2025, no Meio & Mensagem, 06/01/2026',0],
  ['66%','foi o aumento das contratações de profissionais neurodivergentes no Brasil em dois anos.','Gupy, na Folha de Pernambuco, 20/11/2026',1]],
 lenteFrase:'O <mark class="m1">desafio</mark> da <b>inclusão</b> de <mark class="m2">pessoas neurodivergentes</mark> no <b>mercado de trabalho</b>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “desafio” pede os obstáculos: o que impede a entrada, a permanência e o crescimento no emprego.'],['Social','Quem é mais afetado?','Adultos autistas, com TDAH ou com dislexia, muitos deles sem diagnóstico.'],['Emocional','Que valores estão em jogo?','Respeito, paciência e reconhecimento do talento.']],
 lados:['A lei já garante um trabalho acessível','A seleção, o ambiente e a carreira ainda excluem'],
 lado1:'Lei Brasileira de Inclusão: trabalho acessível',mapaImg:'alienista',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
