import express from "express";  // importa o express

const app = express();          // cria aplicação
app.use(express.json());        // permite JSON no body das requisições

// aqui está o endpoint
app.get("/status", (req, res) => {
  res.json({ message: "API rodando 🚀", status: "ok" });
});

// escolhe a porta para rodar
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));