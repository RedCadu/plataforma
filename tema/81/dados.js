/* Tema 51 (para casa) · Liberdade de expressão (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'stalin',a:'As fotos apagadas de Stálin',b:'Censura soviética',r:'Sem liberdade de expressão, o poder reescreve até o passado.',m:'O regime soviético retocava fotos oficiais para fazer desaparecer adversários, como Trótski.',p:'Introdução',c:'br',semDe:true},
 {o:'welles',a:'Orson Welles',b:'A Guerra dos Mundos',r:'Uma ficção com voz de notícia já bastou para enganar.',m:'Parte dos ouvintes tomou como real uma invasão marciana narrada no rádio.',p:'Introdução',c:'la'},
 {o:'jornal',a:'Lei de Acesso à Informação',b:'Dados públicos ao cidadão',r:'Quem fala livremente também pode conferir antes de falar.',m:'Obriga os órgãos públicos a divulgar dados e a responder ao cidadão.',p:'Lado 1',c:'gr'},
 {o:'arendt',a:'Hannah Arendt',b:'Verdade e Política',r:'Opinar é um direito, mas inventar um fato não é opinião.',m:'A filósofa separa a opinião do fato: sem respeito aos fatos, a liberdade de opinião vira farsa.',p:'Lado 2, caminho A',c:'br'},
 {o:'pariser',a:'Eli Pariser',b:'O Filtro Invisível',r:'A mentira que agrada circula sem encontrar resposta.',m:'O ativista mostra como o algoritmo entrega a cada um aquilo com que ele já concorda.',p:'Lado 2, caminho B',c:'cr'},
 {o:'freire',a:'Paulo Freire',b:'Pedagogia da Autonomia',r:'Ser livre para falar pede preparo para duvidar.',m:'O educador defende que a curiosidade ingênua se torne crítica por meio do ensino.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Mentira com nome de opinião',d:'Cobrado pela mentira, o autor responde: é a minha opinião.',a:3,p:'Opinião com base no fato',e:[['Pede','que a crítica seja livre, mas parta de fatos conferidos'],['Vantagem','o debate continua aberto, e a mentira perde o disfarce']]},
 B:{t:'Bolha sem contraditório',d:'O vídeo falso só chega a quem já quer acreditar nele.',a:4,p:'Janela na bolha',e:[['Pede','que as redes mostrem fontes e versões diferentes do mesmo assunto'],['Vantagem','o usuário compara antes de formar a sua opinião']]},
 C:{t:'Ninguém ensinou a checar',d:'O jovem sabe publicar, mas não sabe procurar a fonte.',a:5,p:'Aula de duvidar',e:[['Pede','que a escola ensine a ler, a comparar e a conferir notícias'],['Vantagem','o cidadão se protege da mentira sem precisar de censura']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a liberdade de expressão seja um direito fundamental, a propagação da desinformação coloca em risco a própria democracia.'],
 ['v','De fato, um áudio anônimo afirma ter mudado o dia da votação. A notícia falsa corre pelos grupos do bairro, e uma eleitora idosa chega à escola quando os portões já estão fechados.'],
 ['a','O voto perdido pelo áudio comprova a tese de Eugênio Bucci, em “Existe Democracia sem Verdade Factual?”, pois a opinião só é livre quando nasce de um fato verdadeiro.'],
 ['g','Assim, combater a mentira fabricada não cala o cidadão, e sim devolve a ele o direito de decidir com base na realidade.']];
window.TEMA={
 titulo:'Liberdade de expressão',selos:['Tema para casa 51','UFGD'],fecho:true,arte:'Megafone que solta balões de fala rachados, trocados por balões inteiros a cada etapa',
 frase:'<b>Liberdade de expressão</b>: <b>direito fundamental</b> ou <b>risco</b> à propagação da <b>desinformação</b>?',
 fim:'A palavra saiu inteira',ganhos:{leu:'O primeiro balão ficou inteiro',visto:'Mais um balão ficou inteiro'},
 videos:['metade','citou','isso','ademais'],
 textos:['Direito fundamental, não absoluto','Plataformas passam a responder','Regular sem censurar'],
 numeros:[['63,4%','dos brasileiros dizem encontrar informações falsas na internet com frequência.','Instituto Idea, em O Liberal, 10/11/2026',1],
  ['53,5%','dos entrevistados já acreditaram em alguma desinformação.','Instituto Idea, em O Liberal, 10/11/2026',0],
  ['31,5%','dos entrevistados não conhecem nenhuma agência de checagem de notícias.','Instituto Idea, em O Liberal, 10/11/2026',1],
  ['52º lugar','é a posição do Brasil, entre 180 países, no ranking mundial de liberdade de imprensa.','Repórteres sem Fronteiras, no Reuters Institute, 2026',0]],
 lenteFrase:'<b>Liberdade de expressão</b>: <b>direito fundamental</b> <mark class="m1">ou</mark> <b>risco</b> à propagação da <mark class="m2">desinformação</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','O “ou” pede uma posição: direito, risco ou um direito com responsabilidade.'],['Social','Quem é mais afetado?','Quem recebe a mentira no celular e quem é atingido por ela.'],['Emocional','Que valores estão em jogo?','Liberdade, verdade, respeito e responsabilidade.']],
 lados:['Falar livremente sustenta a democracia','A liberdade vira escudo para a mentira'],
 lado1:'Lei de Acesso à Informação: conferir é direito',mapaImg:'stalin',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
