import SubCategoria from "./subCategoria.model.js"
import type {
    ICreateSubCategoriaDTO,
    IUpdateSubCategoriaDTO
} from "./subCategoria.types.js";

class SubCategoriaService {

    public async create(data:ICreateSubCategoriaDTO) {
        const subCategoria = await SubCategoria.create({
            nome: data.nome,
            descricao: data.descricao,
            codigo: data.codigo,
            status: data.status,
            categoria: data.categoria
        });

        return subCategoria;
    }

    public async findAll(){
        return await SubCategoria.find().populate("categoria");
    }

    public async findByIdService(id:string){
        return await SubCategoria.findById(id); 
    }

    public async update(id: string, data:IUpdateSubCategoriaDTO){
        return await SubCategoria.findByIdAndUpdate(id, data, {
            returnDocument: 'after',
            runValidators: true,
        });
    }

    public async delete(id: string){
        return await SubCategoria.findByIdAndDelete(id);
    }
}

export default new SubCategoriaService;