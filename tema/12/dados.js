/* Tema para casa 12 · personas por IA e luto. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'frankenstein',a:'Mary Shelley',b:'Frankenstein',r:'A tecnologia volta a prometer o impossível: vencer a morte.',m:'No romance, Victor tenta vencer a morte e cria um ser fora do seu controle.',p:'Introdução',c:'br'},
 {o:'evaristo',a:'Conceição Evaristo',b:'Olhos d’Água',r:'Hoje a máquina promete pronta a lembrança que a filha procura.',m:'No conto, a narradora tenta lembrar a cor dos olhos da mãe: a memória de quem amamos é preciosa.',p:'Introdução',c:'la'},
 {o:'sus',a:'Constituição Federal',b:'Direito à saúde',r:'Cuidar da dor de quem perdeu alguém também é cuidar da saúde.',m:'A Constituição define a saúde como direito de todos, e a dor emocional faz parte dela.',p:'Lado 1',c:'gr'},
 {o:'frankenstein',a:'Mary Shelley',b:'Frankenstein',r:'Recusar a despedida, como Victor, tem um custo para quem fica.',m:'Victor dá vida a uma criatura e foge das consequências: o criador não responde pelo que fez.',p:'Lado 2, caminho A',c:'br'},
 {o:'lgpd',a:'Lei Geral de Proteção de Dados',b:'Controle dos dados pessoais',r:'Quem morreu não autorizou o uso da própria voz.',m:'A lei exige regras para o uso de dados pessoais e abre a pergunta: quem decide pela imagem de quem já morreu?',p:'Lado 2, caminho B',c:'cr'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'A empresa transforma a saudade em assinatura mensal.',m:'O pensador indígena critica um modo de vida que transforma tudo em produto.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Luto interrompido',d:'A conversa com a máquina adia a despedida, noite após noite.',a:3,p:'Luto acompanhado',e:[['Agente','o Ministério da Saúde'],['Ação','orientar o uso dessas tecnologias no luto'],['Meio','protocolos com acompanhamento psicológico'],['Finalidade','que a persona não substitua a despedida'],['Detalhamento','com atendimento pelo SUS para enlutados']]},
 B:{t:'Morto sem consentimento',d:'Áudios e fotos viram avatar de quem nunca autorizou.',a:4,p:'Consentimento em vida',e:[['Agente','o Congresso Nacional'],['Ação','exigir autorização prévia para criar avatares'],['Meio','lei que inclua o tema no testamento'],['Finalidade','que ninguém vire persona sem querer'],['Detalhamento','com punição ao uso indevido']]},
 C:{t:'Dor como produto',d:'A empresa cobra para manter ativa a voz de quem morreu.',a:5,p:'Limites ao mercado',e:[['Agente','a Agência Nacional de Proteção de Dados'],['Ação','fiscalizar as empresas de grief tech'],['Meio','regras de publicidade e uso de dados'],['Finalidade','que a dor não vire produto'],['Detalhamento','com relatórios públicos de fiscalização']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a tecnologia possa trazer conforto, a criação de personas por inteligência artificial prejudica a humanidade quando interrompe o luto.'],
 ['v','De fato, um filho conversa todas as noites com um programa treinado para imitar a voz do pai. Ele conta o dia, ouve um conselho fabricado e, meses depois, ainda não falou com ninguém da família sobre a perda.'],
 ['a','A perda sem conversa preocupa a psicóloga Maria Júlia Kovács, estudiosa da morte e do luto, para quem o silêncio sobre o assunto aumenta o sofrimento.'],
 ['g','Assim, a voz artificial ocupa o lugar da despedida, e a saudade, sem encontrar um ouvinte humano, deixa de se transformar em memória.']];
window.TEMA={
 titulo:'Grief Tech',selos:['Tema para casa 12','Vestibular'],arte:'Flor murcha em um vaso de tela, que abre uma pétala a cada etapa',
 frase:'A <b>criação de personas por IA</b> (Grief Tech) <b>beneficia</b> a <b>humanidade</b>?',
 fim:'A lembrança floresceu',ganhos:{leu:'A primeira pétala se abriu',visto:'Mais uma pétala se abriu'},
 videos:['metade','citou','isso','ademais'],
 textos:['O robô que imita quem morreu','Aceitar a perda leva tempo'],
 numeros:[['25%','dos entrevistados que perderam alguém nos dois anos anteriores se imaginam usando IA para falar com um ente falecido.','ESPM, na Fast Company Brasil, 03/11/2025',1],
  ['1.503.267','mortes ocorreram no Brasil em 2025.','IBGE, na Agência Gov, 09/12/2026',0],
  ['6%','dos familiares ouvidos em um estudo na Dinamarca mantiveram um luto intenso até três anos depois da perda.','Agência Einstein, na CNN Brasil, 18/11/2025',1]],
 lenteFrase:'A <b>criação de personas por IA</b> (Grief Tech) <mark class="m1">beneficia</mark> a <mark class="m2">humanidade</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','“Beneficia” pede uma resposta: pese o conforto da persona e o tempo do luto.'],['Social','Quem é mais afetado?','Pessoas enlutadas e famílias expostas a um mercado sem regras.'],['Emocional','Que valores estão em jogo?','Saudade, consentimento e aceitação da morte.']],
 lados:['A persona digital pode trazer conforto','A persona digital pode impedir o luto'],
 lado1:'Constituição Federal: saúde é cuidar da dor',mapaImg:'frankenstein',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
