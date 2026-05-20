aixo, criei o array com os 5 objetos contendo as propriedades solicitadas e, logo em seguida, adicionei os comandos para acessar as informações que você pediu.

💻 Código da Atividade
JavaScript
// 1. Criando o array 'alunos' com 5 objetos
''
const lista = [
    {name: "miguel", idade: "16", disciplinaPreferida: "matematica"}, 
    {name: "pedro", idade: "15", disciplinaPreferida: "portugues"},
    {name: "davi", idade: "16", disciplinaPreferida: "portugues"},
    {name: "rafael", idade: "15", disciplinaPreferida: "matematica"},
    {name: "lucas", idade: "15", disciplinaPreferida: "ciencias"},
    {name: "dezel", idade: "16", disciplinaPreferida: "ciencias"},
]

alert(lista[0].name)
alert(lista[0].idade)
alert(lista[0].disciplinaPreferida)
alert(lista[1].name)
alert(lista[1].idade)
alert(lista[1].disciplinaPreferida)
alert(lista[2].name)
alert(lista[2].idade)
alert(lista[2].disciplinaPreferida)
alert(lista[3].name)
alert(lista[3].idade)
alert(lista[3].disciplinaPreferida)
alert(lista[4].name)
alert(lista[4].idade)
alert(lista[4].disciplinaPreferida)
alert(lista[5].name)
alert(lista[5].idade)
alert(lista[5].disciplinaPreferida)


const lista16idade = lista.filter(aluno => aluno.idade === "16")
const lista15idade = lista.filter(aluno => aluno.idade === "15")

const listaPortugues = lista.filter(aluno => aluno.disciplinaPreferida === "portugues")
const listaCiencias = lista.filter(aluno => aluno.disciplinaPreferida === "ciencias")
const listaMatematica = lista.filter(aluno => aluno.disciplinaPreferida === "matematica")

alert("Alunos com 16 anos:\n\n" + JSON.stringify(lista16idade, null, 2))

alert("Alunos com 15 anos:\n\n" + JSON.stringify(lista15idade, null, 2))

alert("Preferem Português:\n\n" + JSON.stringify(listaPortugues, null, 2))

alert("Preferem Ciências:\n\n" + JSON.stringify(listaCiencias, null, 2))

alert("Preferem Matemática:\n\n" + JSON.stringify(listaMatematica, null, 2))
''

// 2. Acessando o nome do primeiro aluno
// Lembre-se: em programação, a contagem dos índices começa no zero (0).
const nomePrimeiro = alunos[0].nome;
console.log("Nome do primeiro aluno:", nomePrimeiro); 
// Resultado: Ana

// 3. Acessando a disciplinaPreferida do último aluno
// O último aluno está no índice 4 (pois temos 5 itens: 0, 1, 2, 3, 4).
const disciplinaUltimo = alunos[4].disciplinaPreferida;
console.log("Disciplina preferida do último aluno:", disciplinaUltimo); 
// Resultado: Artes

/* 💡 DICA EXTRA: 
Se você não souber o tamanho exato do array e quiser pegar sempre o último, 
pode usar: alunos[alunos.length - 1].disciplinaPreferida 
*/
📚 Entendendo o que foi feito:
[ ] Colchetes: Usados para criar e delimitar o Array (a lista).

{ } Chaves: Usadas para criar os Objetos dentro da lista.

Índices: Para acessar um item na lista, usamos a posição dele. O primeiro item é sempre o [0], o segundo é o [1], e assim por diante.

Notação de ponto (.): Depois de selecionar o objeto na lista (ex: alunos[0]), usamos o ponto para acessar a propriedade específica dele (ex: .nome).
