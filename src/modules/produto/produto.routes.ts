import { Router } from "express";
import ProdutoController from "./produto.controller.js";
import produtoController from "./produto.controller.js";

const ProdutoRoutes = Router();

ProdutoRoutes.post('/', ProdutoController.create);
ProdutoRoutes.get('/', ProdutoController.findAll);
ProdutoRoutes.get('/:id', ProdutoController.findById);
ProdutoRoutes.put('/:id', ProdutoController.update); 
ProdutoRoutes.delete('/:id', produtoController.delete);

export default ProdutoRoutes;