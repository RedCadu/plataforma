/* Tema para casa 9 · Vida pessoal x trabalho. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'orwell',a:'George Orwell',b:'1984',r:'O celular levou a vigilância do trabalho para a sala de casa.',m:'No romance, Winston vive vigiado por telas o tempo todo, até dentro de casa.',p:'Introdução',c:'br'},
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'Quem vive só para a função perde o resto da vida.',m:'No romance, cada pessoa vive para cumprir a sua função na sociedade.',p:'Introdução',c:'la'},
 {o:'carteira',a:'Constituição Federal',b:'Direitos do trabalho',r:'A lei já diz que o dia de trabalho tem hora para acabar.',m:'A Constituição limita a jornada e, assim, garante um tempo fora do trabalho.',p:'Lado 1',c:'gr'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'Responder ao chefe no jantar faz da vida inteira um expediente.',m:'O pensador critica a produtividade sem sentido, que transforma a vida em trabalho.',p:'Lado 2, caminho A',c:'br'},
 {o:'jesse2',a:'Jessé Souza',b:'A Elite do Atraso',r:'Quem acredita que só falta esforço se culpa até na folga.',m:'O sociólogo critica o mito da meritocracia, que faz o trabalhador se cobrar sem parar.',p:'Lado 2, caminho B',c:'cr'},
 {o:'reforma',a:'Lei da Reforma Psiquiátrica',b:'Cuidado em saúde mental',r:'Quem perde o emprego e a identidade juntos precisa de cuidado.',m:'A lei organizou a rede de saúde mental e dá base ao cuidado com o esgotamento profissional.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Sempre disponível',d:'A mensagem das dez da noite mantém o corpo em alerta.',a:3,p:'Horário respeitado',e:[['Agente','o Congresso Nacional'],['Ação','regulamentar o direito à desconexão'],['Meio','lei que proíba cobrança fora do expediente'],['Finalidade','que o descanso seja respeitado'],['Detalhamento','com multa às empresas que descumprirem']]},
 B:{t:'Culpa de descansar',d:'O profissional se sente mal quando não produz.',a:4,p:'Descanso sem culpa',e:[['Agente','as empresas'],['Ação','cuidar da saúde mental dos funcionários'],['Meio','programas de prevenção ao burnout'],['Finalidade','que descansar volte a ser direito'],['Detalhamento','com acompanhamento psicológico']]},
 C:{t:'Trabalho como identidade',d:'Sem o crachá, a pessoa já não sabe dizer quem é.',a:5,p:'Vida além do crachá',e:[['Agente','as escolas e a mídia'],['Ação','valorizar o tempo livre e a convivência'],['Meio','campanhas e debates sobre equilíbrio'],['Finalidade','que a identidade não se resuma ao emprego'],['Detalhamento','com exemplos de rotinas saudáveis']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei limite a jornada, a vida profissional ainda invade a pessoal, e a separação entre as duas parece impossível para muitos trabalhadores.'],
 ['v','De fato, durante o jantar, o telefone da mãe acende com o nome do chefe. Ela responde com uma das mãos, corta a comida da filha com a outra e, ao terminar, encontra a menina adormecida no sofá.'],
 ['a','O jantar atravessado pela mensagem ilustra a crítica de Ailton Krenak, em “A Vida Não é Útil”, à existência medida pela utilidade, pois até o tempo da filha precisa dar lugar à produção.'],
 ['g','Assim, a casa vira extensão do escritório, e separar as duas vidas depende de devolver ao trabalhador o direito de não responder.']];
window.TEMA={
 titulo:'Vida pessoal x trabalho',selos:['Tema para casa 9','Vestibular'],arte:'Notebook na sala de casa, que se fecha um pouco a cada etapa',
 frase:'É <b>possível separar</b> a <b>vida profissional</b> da <b>vida pessoal</b> na <b>atualidade</b>?',
 fim:'O expediente acabou',ganhos:{leu:'A tela começou a fechar',visto:'A tela fechou mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['Trabalhar demais adoece','A casa virou escritório'],
 numeros:[['88,9%','de 45 empresas ouvidas não têm regra formal sobre contato de trabalho fora do expediente.','ABQV, no portal Viva, 29/07/2026',1],
  ['7,9%','dos trabalhadores do setor privado, sem contar os domésticos, trabalhavam em casa em 2024.','IBGE, no Jornal do Brasil, novembro de 2025',0],
  ['4.880','auxílios-doença por burnout foram concedidos no Brasil em 2024. Em 2021, foram 823.','Ministério da Previdência Social, no ABC do ABC, 11/01/2026',1]],
 lenteFrase:'É <mark class="m1">possível separar</mark> a <b>vida profissional</b> da <mark class="m2">vida pessoal</mark> na <b>atualidade</b>?',
 lentes:[['Cognitivo','O que a frase pede?','“É possível separar” pede uma resposta, e a tecnologia explica a dificuldade.'],['Social','Quem é mais afetado?','Quem trabalha em casa e quem nunca sai do grupo da empresa.'],['Emocional','Que valores estão em jogo?','Descanso, saúde mental e identidade fora do trabalho.']],
 lados:['Há caminhos para separar as duas vidas','O trabalho ainda invade a casa'],
 lado1:'Constituição Federal: a jornada tem limite',mapaImg:'orwell',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
