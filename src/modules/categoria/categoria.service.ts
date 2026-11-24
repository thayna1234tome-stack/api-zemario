import Categoria from "./categoria.model.js"
import type {
    ICreateCategoriaDTO,
    IUpdateCategoriaDTO
} from "./categoria.types.js";

class CategoriaService {

    public async create(data:ICreateCategoriaDTO) {
        const categoria = await Categoria.create({
            nome: data.nome,
            descricao: data.descricao,
            codigo: data.codigo,
            status: data.status,
        });

        return categoria;
    }

    public async findAll(){
        return await Categoria.find();
    }

    public async findByIdService(id:string){
        return await Categoria.findById(id); 
    }

    public async update(id: string, data:IUpdateCategoriaDTO){
        return await Categoria.findByIdAndUpdate(id, data, {
            returnDocument: 'after',
            runValidators: true,
        });
    }

    public async delete(id: string){
        return await Categoria.findByIdAndDelete(id);
    }
}

export default new CategoriaService;