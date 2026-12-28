/* Tema 51 · etarismo no mercado de trabalho (UFGD). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu em 27/12/2026.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'O mercado esconde o cabelo branco, como o romance esconde a velhice.',m:'Na sociedade do romance, a velhice é escondida, e todos parecem jovens até o fim.',p:'Introdução',c:'br'},
 {o:'idoso',a:'Constituição Federal',b:'Amparo às pessoas idosas',r:'Quem envelhece tem direito a amparo, e não à porta fechada.',m:'A Constituição dá à família, à sociedade e ao Estado o dever de amparar as pessoas idosas.',p:'Lado 1',c:'gr'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'Medida só pela utilidade, a pessoa é descartada quando envelhece.',m:'O pensador critica uma sociedade que mede o valor das pessoas apenas pela utilidade produtiva.',p:'Lado 2, caminho A',c:'la'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'Na pressa do mercado, a experiência passa por atraso.',m:'O geógrafo critica um sistema que valoriza a velocidade e descarta quem não acompanha o ritmo.',p:'Lado 2, caminho B',c:'br'},
 {o:'chimamanda2',a:'Chimamanda Ngozi Adichie',b:'Sejamos Todos Feministas',r:'A mulher madura enfrenta o machismo e o etarismo ao mesmo tempo.',m:'A escritora mostra como as expectativas impostas às mulheres limitam suas oportunidades.',p:'Lado 2, caminho C',c:'cr'}];
const CAMINHOS={
 A:{t:'Juventude como padrão',d:'Anúncios e triagens favorecem os mais jovens.',a:2,p:'Seleção às cegas',e:[['Pede','currículos sem idade e avaliação por competência'],['Vantagem','mais igualdade na triagem']]},
 B:{t:'Experiência vista como custo',d:'O profissional maduro é tachado de caro e ultrapassado.',a:3,p:'Experiência que vale',e:[['Pede','incentivos às empresas que contratam profissionais com mais de 50 anos'],['Vantagem','o conhecimento é preservado']]},
 C:{t:'Mulher envelhece em dobro',d:'Machismo e etarismo se somam.',a:4,p:'Sem dupla barreira',e:[['Pede','metas de contratação de mulheres maduras'],['Vantagem','mais oportunidades para elas']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a Constituição proíba a escolha pela idade, o mercado de trabalho brasileiro ainda descarta a experiência dos profissionais maduros.'],
 ['v','De fato, anúncios de vaga pedem perfil jovem, e o currículo de uma pessoa com trinta anos de profissão é eliminado antes da entrevista. Onde existe conhecimento, a empresa enxerga apenas custo.'],
 ['a','A conta fria da empresa segue a lógica criticada por Ailton Krenak, em “A Vida Não é Útil”, pois reduz a pessoa à utilidade e trata como descartável o trabalhador mais velho.'],
 ['g','Assim, a experiência recebe elogio no discurso e perde valor na hora da contratação.']];
window.TEMA={
 titulo:'Etarismo no trabalho',selos:['Tema da sala 9','UFGD'],fecho:true,arte:'Escada de trabalho com degraus faltando, que se completa a cada etapa',
 frase:'O <b>etarismo</b> e os limites da <b>valorização da experiência</b> no <b>mercado de trabalho</b> brasileiro',
 fim:'A escada chega ao alto',ganhos:{leu:'Um degrau entrou na escada',visto:'Mais um degrau no lugar'},
 videos:['metade','citou','isso','ademais'],
 textos:['O que é etarismo','41% já sofreram etarismo','Empresas admitem a desigualdade','Barrados na primeira triagem','A lei proíbe limite de idade'],
 numeros:[['1 em cada 4','pessoas com 60 anos ou mais estava trabalhando no Brasil no fim de 2025.','Nexus, com dados do IBGE, na IstoÉ, 11/06/2026',1,'pessoa',1,4],
  ['53%','dos trabalhadores com 60 anos ou mais estão na informalidade. No país, a média é de 38%.','Nexus, com dados do IBGE, no Correio Braziliense, 11/06/2026',0],
  ['17%','dos idosos ocupados tinham carteira assinada em 2024. No conjunto do país, eram 38,9%.','IBGE, na Folha de Pernambuco, 03/12/2025',1],
  ['26,2%','das mulheres de 60 a 69 anos trabalhavam em 2024. Entre os homens, eram 48%.','IBGE, na Agência Gov, 03/12/2025',0]],
 lenteFrase:'O <b>etarismo</b> e os <mark class="m1">limites</mark> da valorização da <b>experiência</b> no <mark class="m2">mercado de trabalho brasileiro</mark>',
 lentes:[['Cognitivo','O que a frase pede?','Relacionar o valor da experiência às barreiras do mercado.'],['Social','Quem é mais afetado?','Profissionais com mais de 50 anos, sobretudo mulheres.'],['Emocional','Que valores estão em jogo?','Respeito, reconhecimento e dignidade.']],
 lados:['A experiência tem valor e proteção legal','O mercado ainda descarta pela idade'],
 lado1:'Constituição: amparo a quem envelhece',mapaImg:'huxley',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
