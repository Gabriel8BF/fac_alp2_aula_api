
import express from "express";
import produtoRoutes from "./src/routes/produto.routes.js";

const app=express();

app.use(express.json());//quando for fazer uma requisição, criar a resposta usando esse .json dessa forma

app.use(produtoRoutes);

app.listen(3000,()=>{ //porta 3000, usa arrow funcion pq nunca mais usaremos ela, logo só cria uma pra inicializar o processo
    console.log("Servidor rodando na porta 3000...");
});
