const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.use(express.json());

// const path = require("path")

app.post("/alunos", (req, res) => {
    try {
        const { alunos, notas } = req.body;
        console.log(alunos.nome + alunos.notas)

        soma = alunos.notas.reduce(function (acumulador, valorAtual, indice, array) { // Esse reduce soma todos as notas
            return acumulador + valorAtual
        })
        media = soma/alunos.notas.length; // Aqui tira a média
        let situacao = "";

        if (media < 6) {  // Se a média for menor que 6, é reprovado, caso contrário, aprovado
            situacao = "REPROVADO";
        } else {
            situacao = "APROVADO";
        }
        const nome = alunos.nome
        res.status(201).json({ nome, media, situacao}); // Aqui devolve o nome, a média e a situação

    } catch (error) {
        console.error("Erro: ", error);
        res.status(500).json({ errorMessage: error.message });
    }
});
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
});