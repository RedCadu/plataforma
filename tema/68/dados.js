/* Tema 68 · Cirurgia plástica entre jovens (UFMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Fecho e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'dorian',a:'Oscar Wilde',b:'O Retrato de Dorian Gray',r:'Filtros e cirurgias prometem um rosto que não envelhece.',m:'Dorian segue jovem e belo, enquanto o retrato envelhece e revela a corrupção da alma.',p:'Introdução',c:'br'},
 {o:'branca',a:'Jacob e Wilhelm Grimm',b:'Branca de Neve',r:'O espelho virou câmera frontal, e a comparação é com milhões.',m:'No conto dos Irmãos Grimm, a rainha pergunta ao espelho quem é a mais bela e não suporta perder o posto.',p:'Introdução',c:'la'},
 {o:'sus',a:'Sistema Único de Saúde',b:'Cirurgia reparadora',r:'A plástica também devolve dignidade e qualidade de vida.',m:'Atende queimados, pessoas com fissura labiopalatina e vítimas de acidentes.',p:'Lado 1',c:'gr'},
 {o:'jurandir',a:'Jurandir Freire Costa',b:'O Vestígio e a Aura',r:'O jovem opera o corpo para caber na imagem da tela.',m:'O psicanalista mostra como o corpo virou vitrine na moral do espetáculo.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'A segurança do paciente some na clínica sem fiscalização.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'neusa',a:'Neusa Santos Souza',b:'Tornar-se Negro',r:'O jovem negro aprende a ver o próprio rosto como defeito.',m:'A psicanalista revela como o negro brasileiro aprende a desejar o ideal branco.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'O rosto do filtro',d:'O filtro afina o nariz, e o jovem quer na vida o rosto da tela.',a:3,p:'O rosto real como medida',e:[['Pede','que o filtro deixe de ser referência de beleza'],['Vantagem','a autoestima não depende da tela']]},
 B:{t:'Risco com preço de promoção',d:'Lipo e harmonização em clínicas irregulares acabam em complicações.',a:4,p:'Bisturi só com segurança',e:[['Pede','que os procedimentos sejam feitos por médicos e em locais fiscalizados'],['Vantagem','menos complicações evitáveis']]},
 C:{t:'Um padrão que embranquece',d:'Afinar o nariz e apagar traços vira desejo de jovens negros.',a:5,p:'Beleza sem embranquecer',e:[['Pede','que os traços negros sejam vistos como beleza, e não como defeito'],['Vantagem','a identidade é preservada']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora cada pessoa tenha direito sobre o próprio corpo, a pressão estética conduz muitos jovens à cirurgia plástica.'],
 ['v','De fato, uma adolescente usa todos os dias um filtro capaz de afinar o nariz e aumentar a boca. Diante do espelho, estranha o próprio rosto e pede de aniversário o nariz da tela.'],
 ['a','O estranhamento diante do espelho confirma a análise de Jurandir Freire Costa, em “O Vestígio e a Aura”, sobre o corpo transformado em centro da identidade, pois a jovem mede o próprio valor pela imagem.'],
 ['g','Assim, a decisão parece livre, mas nasce da comparação, e a autonomia se reduz a escolher a data da cirurgia.']];
window.TEMA={
 titulo:'Cirurgia plástica jovem',selos:['Tema da sala 23','UFMS'],fecho:true,arte:'Espelho riscado de medidas, que somem a cada etapa',
 frase:'<b>Cirurgias plásticas</b> entre <b>jovens</b>: <b>autonomia</b> sobre o corpo ou <b>pressão estética</b>?',
 fim:'O espelho está livre',ganhos:{leu:'A primeira medida se apagou',visto:'Mais uma medida se apagou'},
 videos:['metade','citou','isso','ademais'],
 textos:['Sofrer por defeitos mínimos','Brasil, líder em plásticas','Do filtro ao consultório','Antes e depois nas redes','Menor só com autorização'],
 numeros:[['36,1%','das estudantes de 13 a 17 anos estão descontentes com a própria aparência. Entre os meninos, são 18,2%.','IBGE, PeNSE 2024, na Agência Senado, 08/05/2026',1],
  ['31%','dos brasileiros de 16 anos ou mais têm algum interesse em fazer uma cirurgia plástica gratuita.','Datafolha para a SBCP, no Viva, 26/10/2026',0],
  ['58%','dos estudantes de 13 a 17 anos se dizem satisfeitos com o próprio corpo. Em 2019, eram 66,5%.','IBGE, PeNSE 2024, no Jornal de Brasília, 25/03/2026',0],
  ['6,1 milhões','de brasileiros, em número aproximado, já fizeram procedimento estético com quem não é médico.','Datafolha para a SBCP, na Medicina S/A, 13/11/2026',1]],
 lenteFrase:'Cirurgias plásticas entre <mark class="m2">jovens</mark>: <b>autonomia</b> sobre o corpo <mark class="m1">ou</mark> <b>pressão estética</b>?',
 lentes:[['Cognitivo','O que a frase pede?','Uma resposta: a palavra “ou” põe a escolha livre diante da pressão das redes.'],['Social','Quem é mais afetado?','Adolescentes, sobretudo meninas, e jovens negros diante de um padrão branco.'],['Emocional','Que valores estão em jogo?','Autoestima, aceitação e o valor de cada corpo real.']],
 lados:['Decidir sobre o próprio corpo é autonomia','As redes impõem um padrão de beleza'],
 lado1:'SUS: a cirurgia que devolve dignidade',mapaImg:'dorian',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
