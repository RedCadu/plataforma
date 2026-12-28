/* Tema 48 · Mobilidade acessível (ENEM). Resumo do mapa mental e dos textos motivadores do tema 28, já aprovados pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'A pessoa com deficiência esbarra em barreiras que os outros não veem.',m:'Macabéa circula pela cidade sem que ninguém a perceba.',p:'Introdução',c:'br'},
 {o:'becos',a:'Conceição Evaristo',b:'Becos da Memória',r:'Nos becos da periferia, a cadeira de rodas não passa.',m:'A obra retrata a favela em becos estreitos, onde a vida se aperta.',p:'Introdução',c:'la'},
 {o:'acesso',a:'Constituição Federal',b:'Transporte acessível',r:'A cidade acessível já é uma promessa da Constituição.',m:'A Constituição exige normas para adaptar ruas e veículos de transporte coletivo.',p:'Lado 1',c:'gr'},
 {o:'harvey',a:'David Harvey',b:'Cidades Rebeldes',r:'A calçada quebrada nega o direito à cidade.',m:'O geógrafo defende o direito à cidade como direito de todos de usufruir do espaço urbano.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'O ônibus acessível está na lei, mas o elevador está quebrado.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'djamila',a:'Djamila Ribeiro',b:'O que é Lugar de Fala?',r:'A cidade muda quando ouve quem enfrenta a barreira todo dia.',m:'A filósofa defende que grupos historicamente silenciados tenham sua voz reconhecida.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Calçada que exclui',d:'Buracos e obstáculos impedem a circulação.',a:3,p:'Calçada para todos',e:[['Agente','as prefeituras'],['Ação','padronizar e fiscalizar as calçadas'],['Meio','um programa de reforma com prioridade às rotas de escolas e postos de saúde'],['Finalidade','que a cadeira de rodas circule sem obstáculos'],['Detalhamento','com rampas em todas as esquinas reformadas']]},
 B:{t:'Transporte que falha',d:'Há elevadores quebrados e motoristas despreparados.',a:4,p:'Ônibus que espera',e:[['Agente','as secretarias municipais de mobilidade'],['Ação','garantir frota acessível e manutenção dos elevadores'],['Meio','cláusulas de multa nos contratos com as empresas de ônibus'],['Finalidade','que o transporte público não deixe ninguém no ponto'],['Detalhamento','com treinamento dos motoristas']]},
 C:{t:'Capacitismo no trajeto',d:'Atitudes do dia a dia tratam a deficiência como incômodo.',a:5,p:'Cidade sem capacitismo',e:[['Agente','o Ministério dos Direitos Humanos'],['Ação','promover campanhas contra o capacitismo'],['Meio','mídias e escolas, com protagonismo de pessoas com deficiência'],['Finalidade','que a deficiência deixe de ser vista como incômodo'],['Detalhamento','com divulgação do Disque 100 para denúncias']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a Constituição exija a adaptação das ruas e do transporte, a cidade brasileira ainda barra a pessoa com deficiência.'],
 ['v','De fato, uma moça na cadeira de rodas sai para uma entrevista de emprego. A calçada acaba em um buraco, o ônibus passa com o elevador quebrado, e, no fim da tarde, ela continua a duas quadras de casa.'],
 ['a','O trajeto interrompido repete a separação estudada por Raquel Rolnik, em “O que é Cidade”, entre áreas nobres e áreas marginais, pois a rua também decide quem chega ao trabalho e quem fica no caminho.'],
 ['g','Assim, cada obstáculo retira da pessoa com deficiência muito mais do que o caminho, pois leva embora a vaga, o salário e a autonomia.']];
window.TEMA={
 titulo:'Mobilidade acessível',selos:['Tema da sala 28','ENEM'],arte:'Calçada até o ônibus, com um trecho acessível a mais a cada etapa',
 frase:'Caminhos para ampliar a <b>mobilidade urbana acessível</b> para <b>pessoas com deficiência</b> no Brasil',
 fim:'O caminho está livre até o ônibus',ganhos:{leu:'O primeiro trecho ficou acessível',visto:'Mais um trecho acessível'},
 videos:['metade','citou','isso','ademais'],
 textos:['Ir e vir com autonomia','A rua ainda não tem rampa','Na favela, a barreira é maior','Uma falha rompe todo o trajeto','A lei manda eliminar barreiras'],
 numeros:[['14,4 milhões','de pessoas com 2 anos ou mais tinham alguma deficiência no Brasil em 2022.','IBGE, na Agência Brasil, 23/05/2025',1],
  ['37 minutos','é o tempo médio até o trabalho de quem tem deficiência. Sem deficiência, são 33.','IBGE, no Acessa.com, 18/09/2026',0],
  ['490','dos 5.570 municípios tinham espaços públicos adaptados para a acessibilidade em 2023.','IBGE, em A Crítica, 18/09/2026',1],
  ['5,2 milhões','de pessoas tinham dificuldade para andar ou subir degraus em 2022.','IBGE, na Agência Brasil, 23/05/2025',0]],
 lenteFrase:'<mark class="m1">Caminhos</mark> para ampliar a mobilidade urbana <b>acessível</b> para <mark class="m2">pessoas com deficiência</mark> no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','Caminhos para a cidade acolher quem tem deficiência.'],['Social','Quem é mais afetado?','Pessoas com deficiência, sobretudo nas periferias.'],['Emocional','Que valores estão em jogo?','Autonomia, liberdade e igualdade.']],
 lados:['O Brasil avançou na acessibilidade','A cidade ainda barra quem tem deficiência'],
 lado1:'Constituição: transporte acessível',mapaImg:'clarice',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
