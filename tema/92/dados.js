/* Tema para casa 62 · Transporte público (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'Quem mora longe e não paga a passagem fica fora da cidade.',m:'A escritora chama a favela de quarto de despejo da cidade, o lugar de quem é deixado de fora.',p:'Introdução',c:'br'},
 {o:'vintem',a:'Revolta do Vintém',b:'O povo contra a taxa do bonde',r:'Desde o tempo do bonde, o preço da passagem leva o povo à rua.',m:'No Rio de Janeiro do Império, a população protestou contra a taxa de um vintém nas passagens de bonde.',p:'Introdução',c:'la',semDe:true},
 {o:'carteira',a:'Lei do Vale-Transporte',b:'Direito do trabalhador',r:'A lei já reconhece que o empregado não deve pagar o trajeto sozinho.',m:'O empregador ajuda a custear o caminho entre a casa e o trabalho.',p:'Lado 1',c:'gr'},
 {o:'harvey',a:'David Harvey',b:'Cidades Rebeldes',r:'A tarifa cara transforma o direito à cidade em privilégio.',m:'O geógrafo defende a cidade como direito de todos e critica o espaço urbano tratado como negócio.',p:'Lado 2, caminho A',c:'br'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'O endereço decide quanto da cidade cada morador alcança.',m:'O geógrafo mostra que o valor de cada cidadão muda conforme o lugar em que ele vive.',p:'Lado 2, caminho B',c:'cr'},
 {o:'lerner',a:'Jaime Lerner',b:'Acupuntura Urbana',r:'Uma faixa só para ônibus muda o dia de um bairro inteiro.',m:'O urbanista defende intervenções pontuais e rápidas, capazes de melhorar a cidade ao redor.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Passagem que pesa no bolso',d:'A família soma as passagens de ida e volta e desiste de sair.',a:3,p:'Tarifa que cabe no bolso',e:[['Pede','que o custo do transporte não recaia só sobre o passageiro'],['Vantagem','a família de baixa renda circula sem cortar a compra do mês']]},
 B:{t:'Horas perdidas no caminho',d:'Quem mora longe gasta no ônibus o tempo de estudar e descansar.',a:4,p:'Linhas pensadas na periferia',e:[['Pede','que linhas e horários sejam planejados a partir dos bairros distantes'],['Vantagem','o trabalhador recupera tempo de estudo, descanso e família']]},
 C:{t:'Ônibus preso no trânsito',d:'Lotado, ele disputa a rua com o carro de uma pessoa só.',a:5,p:'Faixa livre para o ônibus',e:[['Pede','que a rua dê prioridade a quem viaja em transporte coletivo'],['Vantagem','a viagem fica mais rápida, e o ônibus volta a ser boa escolha']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o transporte público seja um direito social, a falta de acesso a ele afasta a cidadania de quem mora longe.'],
 ['v','De fato, uma estudante sai de casa às cinco da manhã, espera quarenta minutos e viaja em pé até a faculdade. No ponto, uma mulher em cadeira de rodas vê passar o terceiro ônibus com o elevador quebrado.'],
 ['a','O ponto cheio e o elevador parado confirmam a crítica da urbanista Erminia Maricato ao modelo do automóvel, pois a cidade investe em pistas e condena os mais pobres a um exílio na periferia.'],
 ['g','Assim, quem não consegue circular também não estuda, não se trata e não participa, e o direito fica no ponto.']];
window.TEMA={
 titulo:'Transporte público',selos:['Tema para casa 62','UFGD'],fecho:true,arte:'Catraca presa por correntes, que se soltam uma a uma a cada etapa',
 frase:'A <b>democratização</b> do <b>acesso ao transporte público</b> como condição para a <b>cidadania</b>',
 fim:'A catraca girou para todos',ganhos:{leu:'A primeira corrente caiu',visto:'Mais uma corrente caiu'},
 videos:['metade','citou','isso','ademais'],
 textos:['Transporte agora é direito social','Vinte centavos levaram à rua','O ônibus que não cobra passagem'],
 numeros:[['12,6%','das pessoas levam mais de uma hora para chegar ao trabalho no Brasil.','IBGE, Censo 2022, no Brasil de Fato, 09/10/2025',1],
  ['1,3 milhão','de trabalhadores demoravam mais de duas horas para chegar ao trabalho em 2022.','IBGE, no InfoMoney, 09/10/2025',0],
  ['6 em cada 10','passageiros que responderam a uma pesquisa em 246 cidades estão descontentes com o transporte público.','Pesquisa Qualimob, na AutoData, 13/08/2026',1,'pessoa',6,10],
  ['3,7%','foi a queda no número de viagens feitas em ônibus coletivo no país em 2025.','AutoData, 13/08/2026',0]],
 lenteFrase:'A <mark class="m1">democratização</mark> do <b>acesso ao transporte público</b> como condição para a <mark class="m2">cidadania</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Democratização” pede formas de levar o ônibus a quem hoje fica de fora.'],['Social','Quem é mais afetado?','Trabalhadores e estudantes da periferia, que dependem do ônibus.'],['Emocional','Que valores estão em jogo?','Igualdade, liberdade de ir e vir e pertencimento à cidade.']],
 lados:['A lei já divide o custo da viagem do empregado','A tarifa, a distância e o trânsito excluem a periferia'],
 lado1:'Lei do Vale-Transporte: trajeto dividido',mapaImg:'carolina',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
