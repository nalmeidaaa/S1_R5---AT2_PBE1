const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");

app.use(express.json());

// const path = require("path")

app.post("/soma", (req, res) => {
    try {
        const { numeros } = req.body;

    const numValidos = numeros.filter( //Esse filter filtra qual número é válido e qual não é
              (num) => typeof num === "number" && !isNaN(num)
        )


        soma = numValidos.reduce(function (acumulador, valorAtual, indice, array) { // Esse reduce soma todos os números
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