import type { Request, Response } from "express";
import produtoService from "./produto.service.js";


class ProdutoController {
    public async create(req: Request, resp: Response) {
        const { nome, descricao, preco, status, subCategoria, imagem, ingredientes } = req.body ?? {};
        const produto = await produtoService.create({
            nome,
            descricao,
            preco,
            status,
            subCategoria,
            imagem,
            ingredientes,
        });
        return resp.status(201).json(produto);
    }


    public async findAll(req: Request, resp: Response) {
        const produto = await produtoService.findAll();
        return resp.status(200).json(produto);
    }


    public async findById(req: Request, resp: Response) {
        const { id } = req.params ?? {};
        if (!id || typeof id !== "string") {
            return resp.status(400).json({
                message: "Id inválido",
            });
        }
        const produto = await produtoService.findByIdService(id);
        return resp.status(200).json(produto);
    }



    public async update(req: Request, resp: Response): Promise<Response> {
        const { id } = req.params ?? {};
        const { nome, descricao, preco, status, imagem, ingredientes} = req.body ?? {};
        if (!id || typeof id !== "string") {
            return resp.status(400).json({
                message: "Id inválido",
            });
        }
        const produto = await produtoService.update(id, {
        nome,
        descricao,
        preco,
        status,
        imagem,
        ingredientes,
        });
        return resp.status(200).json(produto);
    }



    public async delete(req: Request, resp: Response): Promise<Response> {
        const { id } = req.params ?? {};
        if (!id || typeof id !== "string") {
            return resp.status(400).json({
                message: "Id inválido",
            });
        }
        await produtoService.delete(id);
        return resp.status(200).json({
        message: "Produto deletada com sucesso",
        })
    }
    

}
export default new ProdutoController();