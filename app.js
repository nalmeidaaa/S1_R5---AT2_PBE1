const express = require("express");
const app = express();
const PORT = 8081;
const fs = require("fs");
const path = require("path")

app.post("/usuarios", (req, res) => {
    try {
        const { nome, email, senha } = req.query;
        if (nome.length <= 2) { // Aqui analisa se o nome há 3 caracteres
            return res.status(400).json({ message: "Erro: O nome deve conter 3 caracteres ou mais." });
        }
        if (!email.includes("@")) { // Aqui analisa se o email inclui @
            return res.status(400).json({ message: "Erro: O email deve conter @." });
        }
        if (senha.length <= 3) { // Aqui analisa se a senha há 4 caracteres
            return res.status(400).json({ message: "Erro: A senha deve conter 4 caracteres ou mais." });
        }
        // Caminho do arquivo usuarios.json
        const arquivo = path.join(__dirname, "usuarios.json"); // Essa constante serve pra salvar o nome e o caminho do arquivo.
        // Lê o arquivo usuarios.json
        let usuarios = [];
        if (fs.existsSync(arquivo)) { // Esse if, anaisa se o arquivo existe
            const data = fs.readFileSync(arquivo, "utf-8");
            usuarios = JSON.parse(data);
        } else {
            fs.writeFileSync(arquivo, "[\n]", "utf-8") // Se não existir, será criado o arquivo. o conteúdo dele, foi escrido como "[\n]" para os polchetes do json existirem.
        }
        // Adiciona novo usuário
        usuarios.push({ nome, email, senha });
        // Salva no arquivo usuarios.json
        fs.writeFileSync(arquivo, JSON.stringify(usuarios, null, 2)); //JSON.stringfy converte usuarios para a 
        console.log(`Seja bem vindo(a), ${nome}! Usuário criado com sucesso.`);
        res.status(201).json({ message: `Seja bem vindo(a), ${nome}! Usuário criado com sucesso.` });
    } catch (error) {
        console.error("Erro: ", error);
        res.status(500).json({ errorMessage: error.message });
    }
});
app.listen(PORT, () => {
    console.log(`Servidor rodando em localhost:${PORT}`);
});