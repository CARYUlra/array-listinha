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