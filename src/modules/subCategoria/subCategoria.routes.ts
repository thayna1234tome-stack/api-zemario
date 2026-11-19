import { Router } from "express";
import SubCategoriaController from "./subCategoria.controller.js";
import subCategoriaController from "./subCategoria.controller.js";

const SubCategoria Routes = Router();

SubCategoriaRoutes.post('/', SubCategoriaController.create);
SubCategoriaRoutes.get('/', SubCategoriaController.findAll);
SubCategoriaRoutes.get('/:id', SubCategoriaController.findById);
SubCategoriaRoutes.put('/:id', SubCategoriaController.update); 
SubCategoriaRoutes.delete('/:id', subCategoriaController.delete);

export default SubCategoriaRoutes;