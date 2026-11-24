import type { Request, Response } from "express";
import subCategoriaService from "./subCategoria.service.js";


class SubCategoriaController {
    public async create(req: Request, resp: Response) {
        const { nome, descricao, codigo, status, categoria } = req.body ?? {};
        const subCategoria = await subCategoriaService.create({
            nome,
            descricao,
            codigo,
            categoria,
            status
        });
        return resp.status(201).json(subCategoria);
    }


    public async findAll(req: Request, resp: Response) {
        const subCategoria = await subCategoriaService.findAll();
        return resp.status(200).json(subCategoria);
    }


    public async findById(req: Request, resp: Response) {
        const { id } = req.params ?? {};
        if (!id || typeof id !== "string") {
            return resp.status(400).json({
                message: "Id inválido",
            });
        }
        const subCategoria = await subCategoriaService.findByIdService(id);
        return resp.status(200).json(subCategoria);
    }



    public async update(req: Request, resp: Response): Promise<Response> {
        const { id } = req.params ?? {};
        const { nome, descricao, codigo, status } = req.body ?? {};
        if (!id || typeof id !== "string") {
            return resp.status(400).json({
                message: "Id inválido",
            });
        }
        const subCategoria = await subCategoriaService.update(id, {
        nome,
        descricao,
        codigo,
        status,
        });
        return resp.status(200).json(subCategoria);
    }



    public async delete(req: Request, resp: Response): Promise<Response> {
        const { id } = req.params ?? {};
        if (!id || typeof id !== "string") {
            return resp.status(400).json({
                message: "Id inválido",
            });
        }
        await subCategoriaService.delete(id);
        return resp.status(200).json({
        message: "SubCategoria deletada com sucesso",
        })
    }
    

}
export default new SubCategoriaController();