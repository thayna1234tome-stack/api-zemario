import { Router } from "express";
import ProdutoRoutes from "./modules/produto/produto.routes.js";

const routes = Router();

routes.get("/teste", (request, response) => {
    console.log("Chamando o endpoint TESTE");
    return response.status(200).json({
        message: "Endpoint de teste funcionando",
    });
});

routes.use("/produtos", ProdutoRoutes);

export default routes;