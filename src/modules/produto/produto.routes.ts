import { Router} from "express";
import ProdutoController from "./produto.controller.js";

const ProdutoRoutes = Router();

ProdutoRoutes.post('/', ProdutoController.create);

export default ProdutoRoutes;