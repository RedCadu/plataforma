/* Tema para casa 27 · Perfeição estética (Vestibular). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:"huxley",a:"Aldous Huxley",b:"Admirável Mundo Novo",r:"O filtro da rede social também fabrica um rosto padrão.",m:"No romance, todos se mantêm jovens e bonitos até o fim da vida.",p:"Introdução",c:"br"},
 {o:"chimamanda",a:"Chimamanda Ngozi Adichie",b:"O Perigo de uma História Única",r:"Um só padrão de beleza apaga todos os outros rostos.",m:"A escritora mostra o risco de uma só imagem passar a representar todos.",p:"Introdução",c:"la"},
 {o:"constituicao",a:"Constituição Federal",b:"Direito à liberdade",r:"Decidir sobre a própria aparência é um direito.",m:"A Constituição garante a liberdade e, com ela, a decisão sobre o próprio corpo.",p:"Lado 1",c:"gr"},
 {o:"huxley",a:"Aldous Huxley",b:"Admirável Mundo Novo",r:"A pressa pelo rosto padrão leva o jovem a quem não tem preparo.",m:"O romance mostra uma sociedade de corpos padronizados e sempre jovens.",p:"Lado 2, caminho A",c:"br"},
 {o:"chimamanda",a:"Chimamanda Ngozi Adichie",b:"O Perigo de uma História Única",r:"Para copiar a única imagem de beleza, aceita-se até produto de risco.",m:"A escritora mostra como uma imagem repetida sem parar vira padrão para todos.",p:"Lado 2, caminho B",c:"cr"},
 {o:"atwood",a:"Margaret Atwood",b:"O Conto da Aia",r:"O corpo da mulher ainda é cobrado pelo olhar dos outros.",m:"No romance, o corpo das mulheres é controlado por quem está no poder.",p:"Lado 2, caminho C",c:"br"}];
const CAMINHOS={
 A:{t:"Profissional sem preparo",d:"Quem não é qualificado atende em sala sem estrutura.",a:3,p:"Profissional habilitado",e:[["Agente","os conselhos de saúde"],["Ação","fiscalizar quem faz os procedimentos"],["Meio","cadastro público de profissionais habilitados"],["Finalidade","que ninguém seja atendido por leigo"],["Detalhamento","com punição a clínicas irregulares"]]},
 B:{t:"Produtos perigosos",d:"A substância de risco pode deixar deformações para sempre.",a:4,p:"Produto seguro",e:[["Agente","a Anvisa"],["Ação","restringir os produtos de risco"],["Meio","fiscalização de clínicas e fornecedores"],["Finalidade","que materiais perigosos saiam do mercado"],["Detalhamento","com alertas públicos"]]},
 C:{t:"Insatisfação sem fim",d:"Um procedimento puxa o outro, e o corpo vira projeto eterno.",a:5,p:"Espelho mais gentil",e:[["Agente","as escolas e a mídia"],["Ação","discutir o padrão irreal dos filtros"],["Meio","campanhas sobre a diversidade de corpos"],["Finalidade","que a autoestima não dependa de intervenção"],["Detalhamento","com acompanhamento psicológico"]]}};
const PARAGRAFO=[
 ['k','Entretanto, embora cuidar da aparência seja um direito, a busca pela perfeição estética ultrapassa os limites da segurança quando os procedimentos não têm fim.'],
 ['v','De fato, uma jovem preenche os lábios aos dezenove anos, o queixo aos vinte e o nariz aos vinte e um. Para pagar a próxima sessão, escolhe uma sala sem médico nem alvará, pela metade do preço.'],
 ['a','O dinheiro gasto no próprio rosto ilustra a tese da antropóloga Mirian Goldenberg, em “O Corpo como Capital”, pois, no Brasil, o corpo trabalhado funciona como riqueza e promessa de ascensão social.'],
 ['g','Assim, a jovem investe a saúde para valorizar a imagem, e o limite só aparece quando o corpo adoece.']];
window.TEMA={
 titulo:"Perfeição estética",selos:["Tema para casa 27", "Vestibular"],arte:"Cinco máscaras cinzas e iguais, que ganham traço e cor próprios a cada etapa",
 frase:"A <b>busca</b> pela <b>perfeição estética</b> e os <b>limites</b> dos <b>procedimentos</b>",
 fim:"Cada máscara tem o seu traço",ganhos:{leu:"A primeira máscara ganhou um traço só dela",visto:"Mais uma máscara ficou única"},
 videos:['metade','citou','isso','ademais'],
 textos:["O corpo virou objeto de consumo", "Antes e depois, mas sem promessa"],
 numeros:[["2,3 milhões", "de cirurgias plásticas estéticas foram feitas no Brasil em 2025, o maior número do mundo.", "ISAPS, comunicado de 29/09/2026", 1],
  ["8 em 31", "estabelecimentos inspecionados pela Anvisa em uma operação em clínicas de estética tiveram o atendimento suspenso.", "Agência Brasil, 15/02/2025", 0],
  ["36,1%", "das meninas de 13 a 17 anos se dizem descontentes com a própria aparência. Entre os meninos, são 18,2%.", "PeNSE, do IBGE, na Agência Senado, 08/05/2026", 1]],
 lenteFrase:"A <mark class=\"m2\">busca</mark> pela <b>perfeição estética</b> e os <mark class=\"m1\">limites</mark> dos <b>procedimentos</b>",
 lentes:[["Cognitivo", "O que a frase pede?", "A palavra “limites” pede dizer até onde o procedimento é seguro e livre."], ["Social", "Quem é mais afetado?", "Quem vive essa “busca” desde cedo: jovens, sobretudo mulheres."], ["Emocional", "Que valores estão em jogo?", "Autoestima, saúde e aceitação."]],
 lados:["Cuidar da aparência é um direito", "Sem limites, a busca pela beleza ameaça a saúde"],
 lado1:"Constituição: liberdade de escolha",mapaImg:"huxley",
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
