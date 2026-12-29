/* Tema para casa 82 · corpo perfeito. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'narciso',a:'O mito de Narciso',b:'Mitologia grega',r:'Quem vive para a própria imagem acaba preso a ela.',m:'Narciso se apaixona pelo próprio reflexo na água e não consegue mais sair dali.',p:'Introdução',c:'br',semDe:true},
 {o:'dorian',a:'Oscar Wilde',b:'O Retrato de Dorian Gray',r:'A aparência intacta pode esconder um grande sofrimento.',m:'Dorian segue jovem e belo, enquanto o retrato envelhece e revela a corrupção da alma.',p:'Introdução',c:'la'},
 {o:'sus',a:'Constituição Federal',b:'Direito à saúde',r:'Cuidar do corpo é um direito, e não uma obrigação de agradar.',m:'A Constituição define a saúde como direito de todos e dever do Estado.',p:'Lado 1',c:'gr'},
 {o:'foucault',a:'Michel Foucault',b:'Vigiar e Punir',r:'Com medo do julgamento, a pessoa passa a vigiar a si mesma.',m:'O filósofo mostra que a vigilância faz a pessoa controlar o próprio corpo, mesmo sem ninguém por perto.',p:'Lado 2, caminho A',c:'br'},
 {o:'jurandir',a:'Jurandir Freire Costa',b:'O Vestígio e a Aura',r:'O corpo vira vitrine, e a pessoa se mede pelo que mostra.',m:'O psicanalista analisa a moral do espetáculo, em que a identidade se constrói pela imagem.',p:'Lado 2, caminho B',c:'cr'},
 {o:'krenak',a:'Ailton Krenak',b:'Ideias para Adiar o Fim do Mundo',r:'Nenhum corpo precisa caber no mesmo molde.',m:'O pensador critica a ideia de uma humanidade homogênea e celebra as diferenças entre as pessoas.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'O olhar que vigia',d:'O medo do comentário decide a roupa, a foto e até o passeio.',a:3,p:'Cuidado sem vigilância',e:[['Pede','que o corpo seja cuidado para viver bem, e não para agradar ao olhar alheio'],['Vantagem','o movimento e o descanso voltam a dar prazer, sem culpa']]},
 B:{t:'Insegurança que dá lucro',d:'O anúncio cria o defeito e, em seguida, vende a solução.',a:4,p:'Desconfiar do anúncio',e:[['Pede','que o público questione quem lucra com a sua insegurança'],['Vantagem','a decisão sobre o corpo nasce da informação, e não da propaganda']]},
 C:{t:'Um só modelo de beleza',d:'A propaganda repete um corpo só e apaga todos os outros.',a:5,p:'Todos os corpos na foto',e:[['Pede','que a escola, a publicidade e as redes mostrem corpos diferentes'],['Vantagem','o jovem se reconhece sem precisar mudar para ser aceito']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o exercício faça bem à saúde, a busca do corpo perfeito transforma o cuidado em prisão.'],
 ['v','De fato, um estudante treina duas vezes por dia, pesa a comida e recusa o bolo de aniversário da irmã. O exame aponta anemia, a mãe se assusta, mas os elogios na academia aumentam a cada semana.'],
 ['a','O elogio ao corpo doente ilustra a pesquisa da historiadora Denise Bernuzzi de Sant’Anna, para quem o peso passou a classificar as pessoas e a prometer sucesso e felicidade, à custa de medo diante do prato.'],
 ['g','Assim, o espelho aprova, o exame reprova, e o jovem continua a confiar no espelho.']];
window.TEMA={
 titulo:'Corpo perfeito',selos:['Tema para casa 82','UNESP'],fecho:true,arte:'Gaiola em volta de uma pessoa, que perde uma grade a cada etapa',
 frase:'O <b>corpo perfeito</b> é <b>saúde</b> ou é <b>prisão</b>?',
 fim:'A pessoa saiu da gaiola',ganhos:{leu:'A primeira grade caiu',visto:'Mais uma grade caiu'},
 videos:['metade','citou','isso','ademais'],
 textos:['A pressa por mudar o corpo','O padrão que controla','Saúde não é aparência'],
 numeros:[['36,1%','das meninas de 13 a 17 anos que estudam se dizem descontentes com a própria aparência. Entre os meninos, são 18,2%.','IBGE, PeNSE 2024, na Agência Senado, 08/05/2026',1],
  ['30,2%','dos casos de bullying entre estudantes tiveram como alvo a aparência do rosto ou do cabelo.','IBGE, PeNSE 2024, no Jornal de Brasília, 25/03/2026',0],
  ['24,7%','dos casos de bullying entre estudantes tiveram como alvo a aparência do corpo.','IBGE, PeNSE 2024, no Jornal de Brasília, 25/03/2026',1]],
 lenteFrase:'O <mark class="m2">corpo perfeito</mark> é <b>saúde</b> <mark class="m1">ou</mark> é <b>prisão</b>?',
 lentes:[['Cognitivo','O que a frase pede?','“Ou” pede uma escolha: diga quando o corpo é cuidado e quando vira cobrança.'],['Social','Quem é mais afetado?','Adolescentes, sobretudo meninas, expostos à comparação nas redes.'],['Emocional','Que valores estão em jogo?','Autoestima, liberdade e respeito às diferenças.']],
 lados:['Cuidar do corpo é saúde e direito de todos','A busca da perfeição prende, vende e exclui'],
 lado1:'Constituição: saúde é direito de todos',mapaImg:'narciso',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
