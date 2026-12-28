/* Tema 52 · celular na escola e atenção (UFGD). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu em 27/12/2026.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'ulisses',a:'Ulisses e o canto das sereias',b:'Mitologia grega, Odisseia',r:'A escola virou o mastro que protege o aluno do canto da notificação.',m:'Ulisses manda que o amarrem ao mastro para ouvir as sereias sem se jogar ao mar.',p:'Introdução',c:'br',semDe:true},
 {o:'escola',a:'Constituição Federal',b:'Direito à educação',r:'Proteger o tempo de aprender é cumprir o direito à educação.',m:'A Constituição define a educação como direito de todos, voltada ao pleno desenvolvimento da pessoa.',p:'Lado 1',c:'gr'},
 {o:'haidt',a:'Jonathan Haidt',b:'A Geração Ansiosa',r:'O celular guardado na escola volta a mandar no jovem em casa.',m:'O psicólogo mostra como o smartphone reconfigurou a infância e ampliou a ansiedade dos jovens.',p:'Lado 2, caminho A',c:'la'},
 {o:'foucault',a:'Michel Foucault',b:'Vigiar e Punir',r:'A regra só imposta faz o aluno obedecer, mas não o convence.',m:'O filósofo mostra que a disciplina imposta de fora produz obediência, e não convicção.',p:'Lado 2, caminho B',c:'br'},
 {o:'carr',a:'Nicholas Carr',b:'A Geração Superficial',r:'O cérebro treinado para o rápido perde a leitura profunda.',m:'O escritor mostra como a internet treina o cérebro para a leitura rápida e dispersa.',p:'Lado 2, caminho C',c:'cr'}];
const CAMINHOS={
 A:{t:'Vício em notificação',d:'O aluno sai da escola e volta à tela.',a:2,p:'Telas em casa',e:[['Pede','campanhas para as famílias sobre o uso do celular'],['Vantagem','a atenção fica protegida também fora da escola']]},
 B:{t:'Adesão difícil',d:'Quatro em cada dez escolas enfrentam resistência.',a:3,p:'Regra combinada',e:[['Pede','que a escola construa a restrição com os alunos'],['Vantagem','mais adesão à regra']]},
 C:{t:'Leitura rasa',d:'O cérebro treinado para o rápido perde o profundo.',a:4,p:'Leitura profunda',e:[['Pede','tempo de leitura sem tela no currículo'],['Vantagem','a concentração é recuperada']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a escola já guarde o celular durante a aula, a atenção dos estudantes continua ameaçada pela hiperconexão.'],
 ['v','De fato, no caminho de casa, o aluno assiste a dezenas de vídeos curtos. À noite, abre o livro, lê três linhas, olha a tela e recomeça do início.'],
 ['a','A pressa de passar para o próximo vídeo ilustra a vida acelerada descrita por Maria Rita Kehl, em “O Tempo e o Cão”, pois a velocidade elimina o tempo necessário à reflexão.'],
 ['g','Assim, a proteção oferecida pela escola termina no portão, e o jovem perde, fora dela, a concentração exigida pelo estudo.']];
window.TEMA={
 titulo:'Celular na escola',selos:['Tema da sala 15','UFGD'],fecho:true,arte:'Mesa de estudo cercada de avisos de celular, que se apagam a cada etapa',
 frase:'O uso do <b>celular nas escolas</b> e os desafios da <b>atenção</b> em tempos de <b>hiperconexão</b>',
 fim:'A atenção voltou para a aula',ganhos:{leu:'O primeiro aviso se apagou',visto:'Mais um aviso se apagou'},
 videos:['metade','citou','isso','ademais'],
 textos:['Muita informação, pouca atenção','Mais atenção, mas também tédio','Conectados várias vezes ao dia','O celular feito para prender','A lei que restringe o celular'],
 numeros:[['94%','dos professores ouvidos veem os alunos mais concentrados nas aulas depois da lei.','MEC, no jornal O Povo, 13/12/2026',1],
  ['4 em cada 10','professores ouvidos dizem que a lei ainda é aplicada em parte e com dificuldades.','MEC, no jornal O Povo, 13/12/2026',0,'pessoa',4],
  ['51%','dos jovens brasileiros avaliados no Pisa 2025 ficaram abaixo do nível mínimo em leitura.','Todos Pela Educação, análise do Pisa, 2026',1],
  ['53%','dos brasileiros não são leitores. É a primeira vez que eles são maioria.','Retratos da Leitura, na Rádio Senado, 29/11/2024',0]],
 lenteFrase:'O uso do celular nas <mark class="m2">escolas</mark> e os <mark class="m1">desafios</mark> da <b>atenção</b> em tempos de <b>hiperconexão</b>',
 lentes:[['Cognitivo','O que a frase pede?','Relacionar a restrição ao celular à qualidade da atenção em sala.'],['Social','Quem é mais afetado?','Estudantes da educação básica, sobretudo os do ensino médio.'],['Emocional','Que valores estão em jogo?','Concentração, convivência e bem-estar.']],
 lados:['A restrição já protege a atenção','A hiperconexão continua disputando o aluno'],
 lado1:'Constituição: o direito de aprender',mapaImg:'ulisses',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
