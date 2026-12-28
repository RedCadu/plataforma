/* Tema para casa 15 · monitoramento de adolescentes na internet. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'orwell',a:'George Orwell',b:'1984',r:'O aplicativo que lê as mensagens do filho lembra o Grande Irmão.',m:'No romance, o Grande Irmão vigia todos, o tempo todo: vigiar demais destrói a confiança.',p:'Introdução',c:'br'},
 {o:'amado',a:'Jorge Amado',b:'Capitães da Areia',r:'Hoje o risco está na tela, e os pais tentam estar presentes.',m:'No romance, meninos crescem sem nenhum adulto por perto: a ausência também é perigo.',p:'Introdução',c:'la'},
 {o:'eca',a:'ECA Digital',b:'Proteção de adolescentes na internet',r:'A lei cobra das empresas parte do cuidado que já era dos pais.',m:'A lei impõe às plataformas o dever de proteger crianças e adolescentes on-line.',p:'Lado 1',c:'gr'},
 {o:'haidt',a:'Jonathan Haidt',b:'A Geração Ansiosa',r:'Quem nunca recebe confiança não aprende a se cuidar.',m:'O psicólogo defende mais autonomia para os jovens, e não só o controle da tela.',p:'Lado 2, caminho A',c:'br'},
 {o:'lgpd',a:'Lei Geral de Proteção de Dados',b:'Privacidade como direito',r:'A conversa do adolescente também é um dado pessoal.',m:'Ao proteger os dados pessoais, a lei reconhece a privacidade como direito.',p:'Lado 2, caminho B',c:'cr'},
 {o:'orwell',a:'George Orwell',b:'1984',r:'Vigiado em tudo, o jovem perde o espaço de errar e aprender.',m:'O romance mostra uma vigilância total, capaz de destruir a intimidade.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Desconfiança',d:'A filha descobre o aplicativo escondido e se fecha.',a:3,p:'Combinado em família',e:[['Agente','as escolas'],['Ação','orientar as famílias sobre educação digital'],['Meio','palestras e cartilhas'],['Finalidade','que o monitoramento seja combinado, e não imposto'],['Detalhamento','com a participação dos próprios adolescentes']]},
 B:{t:'Conta secreta',d:'Vigiado em um perfil, o jovem cria outro que ninguém conhece.',a:4,p:'Confiança construída',e:[['Agente','os pais'],['Ação','conversar sobre os riscos da internet'],['Meio','diálogo frequente sobre a vida digital'],['Finalidade','que o filho não precise esconder nada'],['Detalhamento','com regras claras e progressivas']]},
 C:{t:'Sem espaço para errar',d:'Os pais decidem cada clique, e o jovem não aprende a escolher.',a:5,p:'Autonomia gradual',e:[['Agente','as escolas e as famílias'],['Ação','ampliar a liberdade conforme a idade'],['Meio','acordos que mudem com o amadurecimento'],['Finalidade','que o jovem aprenda a se proteger'],['Detalhamento','com acompanhamento do que foi combinado']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a segurança dos filhos seja dever da família, o monitoramento de adolescentes na internet invade a privacidade quando dispensa o diálogo.'],
 ['v','De fato, um pai instala em segredo um aplicativo e lê as conversas da filha de dezesseis anos. Ela descobre, cria uma conta escondida e, ao receber a ameaça de um desconhecido, não conta a ninguém em casa.'],
 ['a','A conta escondida é uma reação à espera imposta ao jovem e analisada por Contardo Calligaris, em “A Adolescência”, pois os adultos adiam a autonomia do filho sem apresentar um bom motivo.'],
 ['g','Assim, a vigilância secreta produz o perigo temido pelo pai, porque a adolescente sem confiança também fica sem proteção.']];
window.TEMA={
 titulo:'Monitoramento parental',selos:['Tema para casa 15','Vestibular'],arte:'Câmera de vigilância que vira luminária, uma peça a cada etapa',
 frase:'<b>Monitoramento</b> de <b>adolescentes</b> na <b>internet</b> pelos <b>pais</b>',
 fim:'A vigilância virou cuidado',ganhos:{leu:'A primeira peça virou luz',visto:'Mais uma peça virou luz'},
 videos:['metade','citou','isso','ademais'],
 textos:['Entre a proteção e a invasão','Conversar protege mais que vigiar'],
 numeros:[['12,7%','dos estudantes de 13 a 17 anos disseram ter sofrido cyberbullying, segundo a pesquisa de 2024.','IBGE, PeNSE 2024',1],
  ['63,4%','dos estudantes de 13 a 17 anos disseram que os pais entendem seus problemas e preocupações. Em 2019, eram 66,6%.','IBGE, PeNSE 2024',0],
  ['63.214','denúncias de imagens de abuso e exploração sexual infantil na internet chegaram à SaferNet em 2025.','Agência Brasil, fevereiro de 2026',1],
  ['16 anos','é a idade até a qual a conta do adolescente precisa estar vinculada a um responsável, pelo ECA Digital.','Agência Senado, 17/03/2026',0]],
 lenteFrase:'<mark class="m1">Monitoramento</mark> de <mark class="m2">adolescentes</mark> na <b>internet</b> pelos <b>pais</b>',
 lentes:[['Cognitivo','O que a frase pede?','“Monitoramento” pede a relação entre a proteção e a autonomia do jovem.'],['Social','Quem é mais afetado?','Adolescentes e famílias.'],['Emocional','Que valores estão em jogo?','Confiança, segurança e privacidade.']],
 lados:['Monitorar protege o adolescente','Monitorar demais invade a privacidade'],
 lado1:'ECA Digital: proteção também na rede',mapaImg:'orwell',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
