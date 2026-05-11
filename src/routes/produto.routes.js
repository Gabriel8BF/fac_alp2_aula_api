
import produtoController from "../controllers/produto.controller.js";
import { Router } from "express";

const produtoRoutes = Router();

produtoRoutes.get("/produtos",produtoController.findAllProdutoController);

export default produtoRoutes;