Markdown
# 🎓 Cadastro e Filtro de Alunos

> Um script interativo em JavaScript desenvolvido para gerenciar uma lista de estudantes, exibir dados individuais e realizar filtragens dinâmicas por idade e disciplina preferida.

---

## 📑 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Como Executar](#-como-executar)
- [Estrutura dos Dados](#-estrutura-dos-dados)

---

## 📖 Sobre o Projeto

Este projeto foi desenvolvido como uma atividade prática de JavaScript para consolidar conceitos essenciais de programação web. O script cria uma base de dados simulada com objetos de alunos e utiliza métodos nativos do JavaScript para manipular e extrair informações úteis, exibindo os resultados diretamente no navegador.

---

## ✨ Funcionalidades

- [x] **Estrutura de Dados:** Criação de um array contendo múltiplos objetos (alunos).
- [x] **Acesso Direto:** Exibição sequencial das propriedades de cada aluno (`name`, `idade`, `disciplinaPreferida`).
- [x] **Filtros por Idade:** Separação automática de alunos com 15 e 16 anos utilizando o método `.filter()`.
- [x] **Filtros por Disciplina:** Agrupamento de alunos com base nas preferências por Matemática, Português e Ciências.
- [x] **Exibição Formatada:** Uso de `JSON.stringify()` para renderizar as listas filtradas de forma organizada nos alertas.

---

## 💻 Tecnologias Utilizadas

* **JavaScript (ES6+):** Linguagem principal utilizada para toda a lógica de dados, filtros e interatividade.

---

## 🚀 Como Executar

Como o projeto utiliza a função `alert()`, a forma mais fácil de testá-lo é através do navegador.

### Opção 1: Pelo Console do Navegador
1. Abra qualquer página web no seu navegador (ex: Google Chrome).
2. Pressione `F12` (ou clique com o botão direito e vá em **Inspecionar**) e abra a aba **Console**.
3. Copie o código do arquivo javascript, cole no console e pressione `Enter`.

### Opção 2: Integrando ao HTML
1. Crie um arquivo chamado `index.html`.
2. Adicione a estrutura básica do HTML e linke o seu script:
```html
<!DOCTYPE html>
<html lang="PT-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lista de reprova</title>
</head>
<body>
    
    <script src="./script.js"></script>
</body>
</html>
````
<img width="1000" height="750" alt="SpongebobSquarepantsToDoListGIF" src="https://github.com/user-attachments/assets/93c78b6a-7d95-4c11-a532-8dc8f33b284e" />
