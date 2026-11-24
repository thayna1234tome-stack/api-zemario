import type { Request, Response } from "express";
import categoriaService from "./categoria.service.js";


class CategoriaController {
    public async create(req: Request, resp: Response) {
        const { nome, descricao, codigo, status } = req.body ?? {};
        const categoria = await categoriaService.create({
            nome,
            descricao,
            codigo,
            status
        });
        return resp.status(201).json(categoria);
    }


    public async findAll(req: Request, resp: Response) {
        const categoria = await categoriaService.findAll();
        return resp.status(200).json(categoria);
    }


    public async findById(req: Request, resp: Response) {
        const { id } = req.params ?? {};
        if (!id || typeof id !== "string") {
            return resp.status(400).json({
                message: "Id inválido",
            });
        }
        const categoria = await categoriaService.findByIdService(id);
        return resp.status(200).json(categoria);
    }



    public async update(req: Request, resp: Response): Promise<Response> {
        const { id } = req.params ?? {};
        const { nome, descricao, codigo, status } = req.body ?? {};
        if (!id || typeof id !== "string") {
            return resp.status(400).json({
                message: "Id inválido",
            });
        }
        const categoria = await categoriaService.update(id, {
        nome,
        descricao,
        codigo,
        status,
        });
        return resp.status(200).json(categoria);
    }



    public async delete(req: Request, resp: Response): Promise<Response> {
        const { id } = req.params ?? {};
        if (!id || typeof id !== "string") {
            return resp.status(400).json({
                message: "Id inválido",
            });
        }
        await categoriaService.delete(id);
        return resp.status(200).json({
        message: "Categoria deletada com sucesso",
        })
    }
    

}
export default new CategoriaController();