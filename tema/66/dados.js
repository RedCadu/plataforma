/* Tema 66 · Capacitismo (UFMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'extraordinario',a:'Stephen Chbosky',b:'Extraordinário',r:'O preconceito começa no olhar, antes da primeira conversa.',m:'No filme, Auggie, menino com deformidade no rosto, enfrenta olhares e exclusão ao entrar na escola.',p:'Introdução',c:'br'},
 {o:'saramago',a:'José Saramago',b:'Ensaio sobre a Cegueira',r:'Muitos ainda não enxergam a pessoa por trás da deficiência.',m:'No romance, uma epidemia de cegueira revela o pior e o melhor das pessoas diante da vulnerabilidade.',p:'Introdução',c:'la'},
 {o:'libras',a:'Lei de Libras',b:'Língua Brasileira de Sinais',r:'A lei derruba uma barreira entre a pessoa surda e a escola.',m:'A lei reconhece a Libras como meio legal de comunicação.',p:'Lado 1',c:'gr'},
 {o:'diniz',a:'Debora Diniz',b:'O que é Deficiência',r:'Quem tira a pessoa da rua é a calçada quebrada, e não o corpo dela.',m:'A antropóloga mostra que a deficiência nasce das barreiras do ambiente, e não do corpo.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A vaga está garantida em lei, mas a chance de crescer, não.',m:'O jornalista denuncia direitos que só existem no papel e não chegam à vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'sergio',a:'Sérgio Buarque de Holanda',b:'Raízes do Brasil',r:'A pena parece afeto, mas disfarça o preconceito.',m:'O historiador descreve o homem cordial, que tudo resolve pelo afeto.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Acessibilidade que não sai do papel',d:'Calçada quebrada e escola sem rampa impedem de estudar e circular.',a:3,p:'Cidade para todos',e:[['Pede','que ruas, transportes e escolas sejam acessíveis de fato'],['Vantagem','a pessoa com deficiência circula com autonomia']]},
 B:{t:'Cota cumprida, carreira travada',d:'A empresa contrata para evitar multa e não promove.',a:4,p:'Carreira sem teto',e:[['Pede','que a inclusão no trabalho vá além da contratação'],['Vantagem','os talentos crescem, e as empresas ganham']]},
 C:{t:'Pena no lugar de respeito',d:'Adultos com deficiência ainda são tratados como crianças.',a:5,p:'Respeito no lugar da pena',e:[['Pede','que a linguagem e o olhar tratem a pessoa com deficiência como sujeito de direitos'],['Vantagem','a convivência fica livre do preconceito']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei proteja a pessoa com deficiência, o capacitismo ainda limita a presença dela nos espaços de decisão.'],
 ['v','De fato, a empresa abre a vaga, coloca o novo funcionário em uma sala no fundo e nunca pergunta a opinião dele. Nas reuniões, o chefe fala com o colega ao lado.'],
 ['a','O descrédito dentro da empresa confirma a ideia de Debora Diniz, em “O que é Deficiência”, pois a barreira não vem só do corpo do funcionário, mas também de uma sociedade incapaz de reconhecer a competência dele.'],
 ['g','Assim, superar o capacitismo depende de derrubar primeiro a barreira do olhar, porque, sem respeito, a contratação vira apenas presença.']];
window.TEMA={
 titulo:'Capacitismo',selos:['Tema da sala 17','UFMS'],fecho:true,arte:'Escada que vira rampa, um pedaço a cada etapa',
 frase:'<b>Caminhos</b> para <b>superar o capacitismo</b> na <b>sociedade brasileira</b>',
 fim:'O caminho é de todos',ganhos:{leu:'O primeiro degrau virou rampa',visto:'Mais um degrau virou rampa'},
 videos:['metade','citou','isso','ademais'],
 textos:['O que é capacitismo','Preconceito dentro da empresa','Longe do mercado de trabalho','As barreiras antes da vaga','Discriminar é crime'],
 numeros:[['15,2%','dos moradores pesquisados viviam em rua com rampa para cadeirante em 2022.','IBGE, Censo 2022, na Agência Brasil, 17/04/2025',1],
  ['1 em cada 29','vínculos formais de pessoas com deficiência é em cargo de direção ou gerência.','Dieese, com dados da Rais 2025',0],
  ['21,3%','das pessoas com deficiência de 15 anos ou mais não sabem ler nem escrever. Entre as pessoas sem deficiência, são 5,2%.','IBGE, Censo 2022, na Agência Brasil, 23/05/2025',1],
  ['Mais de 100 mil','denúncias de violação contra pessoas com deficiência foram registradas no Brasil, de janeiro a agosto de 2026.','Ouvidoria Nacional de Direitos Humanos, na Agência Gov, 21/09/2026',0]],
 lenteFrase:'<mark class="m1">Caminhos</mark> para <b>superar</b> o <mark class="m2">capacitismo</mark> na <b>sociedade brasileira</b>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “caminhos” pede saídas para o direito chegar ao cotidiano.'],['Social','Quem é mais afetado?','Pessoas com deficiência, pessoas com autismo e suas famílias, sobretudo as mais pobres.'],['Emocional','Que valores estão em jogo?','Respeito, dignidade e recusa da pena como forma de olhar o outro.']],
 lados:['A inclusão já está garantida pela lei','O comportamento do dia a dia ainda exclui'],
 lado1:'Lei de Libras: comunicação sem barreira',mapaImg:'extraordinario',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
