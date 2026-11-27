import { Router } from "express";
import ProdutoRoutes from "./modules/produto/produto.routes.js";
import SubCategoriaRoutes from "./modules/subCategoria/subCategoria.routes.js";
import CategoriaRoutes from "./modules/categoria/categoria.routes.js";
import authRoutes from "./modules/auth/auth.routes.js";

const routes = Router();

routes.get("/teste", (request, response) => {
    console.log("Chamando o endpoint TESTE");
    return response.status(200).json({
        message: "Endpoint de teste funcionando",
    });
});

routes.use("/produtos", ProdutoRoutes);
routes.use("/subCategoria", SubCategoriaRoutes);
routes.use("/categoria", CategoriaRoutes);
routes.use("/auth", authRoutes);

export default routes;