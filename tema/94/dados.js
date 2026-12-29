/* Tema para casa 64 · Inteligência emocional (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'diabo',a:'David Frankel',b:'O Diabo Veste Prada',r:'Muita empresa ainda exige calma de quem é humilhado todo dia.',m:'No filme, a assistente Andy suporta os abusos da chefe para manter o emprego.',p:'Introdução',c:'br'},
 {o:'divertida',a:'Pete Docter',b:'Divertida Mente',r:'A empresa que proíbe a tristeza esconde o problema.',m:'Na animação, a Alegria tenta afastar a Tristeza, até entender que toda emoção tem uma função.',p:'Introdução',c:'la'},
 {o:'capacete',a:'Empresa Promotora da Saúde Mental',b:'Certificado previsto em lei',r:'A lei já dá destaque à empresa que cuida da mente da equipe.',m:'O certificado valoriza ações como apoio psicológico, combate ao assédio e equilíbrio entre trabalho e vida pessoal.',p:'Lado 1',c:'gr'},
 {o:'chaui',a:'Marilena Chauí',b:'O que é Ideologia',r:'O excesso da empresa aparece como fraqueza do funcionário.',m:'A filósofa explica como a ideologia faz parecer natural e individual o que tem origem social.',p:'Lado 2, caminho A',c:'br'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'O sorriso vira mais uma ferramenta a serviço do lucro.',m:'O pensador critica um mundo que mede a vida pela utilidade.',p:'Lado 2, caminho B',c:'cr'},
 {o:'sergio',a:'Sérgio Buarque de Holanda',b:'Raízes do Brasil',r:'A palavra “família” na empresa apaga o limite entre favor e direito.',m:'O historiador descreve o homem cordial, que leva os laços de afeto para o espaço das regras.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'A culpa é do funcionário',d:'Quem adoece com a meta ouve que lhe falta controle emocional.',a:3,p:'Cuidar da causa',e:[['Pede','que a empresa reveja metas e jornadas antes de cobrar equilíbrio'],['Vantagem','a saúde deixa de ser tarefa de uma pessoa só']]},
 B:{t:'Sorriso por obrigação',d:'A atendente ofendida sorri, porque o cliente vai dar nota.',a:4,p:'Direito de não sorrir',e:[['Pede','que o trabalhador possa encerrar um atendimento abusivo sem punição'],['Vantagem','a simpatia volta a ser sincera, e o respeito vale para os dois lados']]},
 C:{t:'Empresa não é família',d:'O chefe fala em família para pedir hora extra sem pagar.',a:5,p:'Respeito com regra clara',e:[['Pede','que a empatia da chefia apareça no horário, no salário e no tratamento'],['Vantagem','a confiança nasce do direito cumprido, e não do favor']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a inteligência emocional apareça em cursos e anúncios de vaga, falta ética nas relações de trabalho contemporâneas.'],
 ['v','De fato, no fim da reunião sobre empatia, os diretores deixam copos e papéis na mesa. A funcionária da limpeza entra, dá boa-tarde, e a conversa continua como se a sala estivesse vazia.'],
 ['a','O boa-tarde sem resposta é a invisibilidade estudada pelo psicólogo Fernando Braga da Costa, autor de “Homens Invisíveis”, após anos de trabalho como gari na universidade, pois o uniforme apaga a pessoa.'],
 ['g','Assim, a emoção bem administrada vale pouco quando só reconhece quem ocupa o mesmo cargo.']];
window.TEMA={
 titulo:'Inteligência emocional',selos:['Tema para casa 64','UFGD'],fecho:true,arte:'Coração apertado em um torno de oficina, que afrouxa uma volta a cada etapa',
 frase:'A <b>ética</b> da <b>inteligência emocional</b> nas <b>relações de trabalho</b> contemporâneas',
 fim:'O coração tem espaço para bater',ganhos:{leu:'O torno afrouxou a primeira volta',visto:'O torno afrouxou mais uma volta'},
 videos:['metade','citou','isso','ademais'],
 textos:['Emoção também conta no currículo','Sorrir virou parte do trabalho','O esgotamento nasce no emprego'],
 numeros:[['45%','dos empregados no Brasil sentiram muito estresse no dia anterior à pesquisa. É a média dos três anos até 2025.','Gallup, relatório de 2026',1],
  ['142.828','novos processos por assédio moral chegaram à Justiça do Trabalho em 2025.','Rota Jurídica, 03/03/2026',0],
  ['16%','dos profissionais ouvidos sentem efeitos negativos das críticas mesmo quando tentam não demonstrar.','Pesquisa Conquer com 500 pessoas, no Correio, 10/09/2026',1]],
 lenteFrase:'A <mark class="m1">ética</mark> da <b>inteligência emocional</b> nas <mark class="m2">relações de trabalho</mark> contemporâneas',
 lentes:[['Cognitivo','O que a frase pede?','“Ética” pede um limite: até onde a empresa pode cobrar emoções?'],['Social','Quem é mais afetado?','Atendentes, vendedores e equipes sob metas e chefias abusivas.'],['Emocional','Que valores estão em jogo?','Respeito, sinceridade e dignidade no trabalho.']],
 lados:['A lei já valoriza a empresa que cuida','O controle emocional vira cobrança sobre o funcionário'],
 lado1:'Certificado em saúde mental: exemplo na lei',mapaImg:'diabo',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
