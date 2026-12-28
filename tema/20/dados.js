/* Tema 20 · Medicalização da vida (tema para casa). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'A pílula de hoje ajuda a suportar rotinas insuportáveis.',m:'No romance, o soma é distribuído para manter todos felizes e produtivos.',p:'Introdução',c:'br'},
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'Trata-se o sintoma, e a causa social continua sem remédio.',m:'Macabéa toma aspirina para uma dor que não sabe nomear.',p:'Introdução',c:'la'},
 {o:'balanca',a:'Código de Defesa do Consumidor',b:'Publicidade abusiva',r:'Vender felicidade em cápsula é explorar quem sofre.',m:'O código proíbe a publicidade enganosa e a abusiva.',p:'Lado 1',c:'gr'},
 {o:'chaui',a:'Marilena Chauí',b:'Brasil: Mito Fundador',r:'O cansaço criado pela meta passa por defeito da pessoa.',m:'A filósofa mostra a naturalização: o que é social passa a parecer individual e inevitável.',p:'Lado 2, caminho A',c:'br'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'O remédio trata a pessoa, e a rotina que adoece continua igual.',m:'O pensador critica a produtividade sem sentido, que adoece as pessoas.',p:'Lado 2, caminho B',c:'cr'},
 {o:'jesse2',a:'Jessé Souza',b:'A Elite do Atraso',r:'Quem não pode parar para o luto recebe a receita e a culpa.',m:'O sociólogo mostra que a desigualdade estrutural é tratada como culpa individual.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Produzir a qualquer custo',d:'A receita devolve a pessoa ao posto, e a meta continua igual.',a:3,p:'Cuidado além do remédio',e:[['Agente','o SUS'],['Ação','ampliar o acesso à psicoterapia'],['Meio','atendimento nos CAPS e nas unidades básicas'],['Finalidade','que o remédio não seja a única resposta'],['Detalhamento','com equipes multiprofissionais']]},
 B:{t:'Causa esquecida',d:'Trata-se a insônia, e ninguém pergunta sobre o salário e a jornada.',a:4,p:'Olhar para a causa',e:[['Agente','o Ministério do Trabalho'],['Ação','fiscalizar as condições de trabalho que adoecem'],['Meio','normas de saúde mental nas empresas'],['Finalidade','que o sofrimento social seja tratado na origem'],['Detalhamento','com metas de prevenção ao burnout']]},
 C:{t:'Sem tempo para sentir',d:'O luto vira sintoma a ser eliminado em poucos dias.',a:5,p:'Tempo de sentir',e:[['Agente','os conselhos de medicina'],['Ação','orientar a prescrição responsável'],['Meio','diretrizes para casos de luto e tristeza'],['Finalidade','que sentimentos não virem doença'],['Detalhamento','com consultas mais longas']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a indústria farmacêutica lucre com o excesso de remédios, a medicalização da vida interessa também à lógica da produtividade.'],
 ['v','De fato, um menino inquieto, em uma turma de quarenta e cinco alunos e sem recreio, recebe um comprimido para render na aula. Ele se acalma, a turma continua cheia, e ninguém mais discute a escola.'],
 ['a','O silêncio sobre a turma cheia confirma a crítica das pesquisadoras Maria Aparecida Moysés e Cecília Collares, pois a medicalização transforma um problema coletivo em defeito do indivíduo e livra as instituições da responsabilidade.'],
 ['g','Assim, o remédio sem necessidade serve a quem cobra rendimento e evita mudanças, enquanto a causa do sofrimento permanece na mesma sala.']];
window.TEMA={
 titulo:'Medicalização da vida',selos:['Tema para casa 20','Vestibular'],arte:'Cartela de comprimidos cinza em que cada pílula vira uma flor a cada etapa',
 frase:'<b>Medicalização</b> da <b>vida</b>: <b>a quem interessa</b>?',
 fim:'A cartela floresceu',ganhos:{leu:'A primeira pílula virou flor',visto:'Mais uma flor nasceu na cartela'},
 videos:['metade','citou','isso','ademais'],
 textos:['Quando viver vira doença','Tristeza comum vira transtorno'],
 numeros:[['546.254','benefícios por transtornos mentais e comportamentais foram concedidos pela Previdência em 2025.','Agência Gov, 28/01/2026',1],
  ['R$ 160,7 bilhões','foi o faturamento aproximado do mercado farmacêutico brasileiro em 2024.','Conselho Federal de Farmácia, 01/09/2025',0],
  ['12,4%','foi a alta no consumo de antidepressivos entre adultos de 29 a 58 anos atendidos por um programa de benefício farmácia.','Funcional Health Tech, no Conselho Federal de Farmácia, 31/07/2025',1]],
 lenteFrase:'<b>Medicalização</b> da <mark class="m2">vida</mark>: <mark class="m1">a quem interessa</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','“A quem interessa?” pede uma resposta: dizer quem ganha com o excesso de remédio.'],['Social','Quem é mais afetado?','Trabalhadores exaustos, estudantes e crianças.'],['Emocional','Que valores estão em jogo?','Sofrimento, cuidado e autonomia.']],
 lados:['O excesso de remédio interessa à indústria farmacêutica','Ele também interessa à lógica da produtividade'],
 lado1:'Código de Defesa do Consumidor: limite à promessa da pílula',mapaImg:'huxley',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
