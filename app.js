const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.use(express.json());

// const path = require("path")

app.post("/soma", (req, res) => {
    try {
        const { numeros } = req.body;

        for (let i = 0; i < numeros.length; i++) { // Esse looping, vê se cada número é inválido. Caso seja, dará um aviso, caso contrário, o código continuará normalmente
            if (numeros[i] == "" || isNaN(numeros[i] || numeros[i] == undefined)) {
                res.status(400).json(`Erro: número(s) inválido.`)
            }
        }
        soma = numeros.reduce(function (acumulador, valorAtual, indice, array) { // Esse reduce soma todos os números
            return acumulador + valorAtual
        })

        res.status(201).json(`O valor da soma é: ${soma}`); // Aqui devolve o nome, a média e a situação

    } catch (error) {
        console.error("Erro: ", error);
        res.status(500).json({ errorMessage: error.message });
    }
});
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
});