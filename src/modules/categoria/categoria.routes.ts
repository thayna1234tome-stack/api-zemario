import { Router } from "express";
import CategoriaController from "./categoria.controller.js";
import categoriaController from "./categoria.controller.js";

const CategoriaRoutes = Router();

CategoriaRoutes.post('/', CategoriaController.create);
CategoriaRoutes.get('/', CategoriaController.findAll);
CategoriaRoutes.get('/:id', CategoriaController.findById);
CategoriaRoutes.put('/:id', CategoriaController.update); 
CategoriaRoutes.delete('/:id', categoriaController.delete);

export default CategoriaRoutes;