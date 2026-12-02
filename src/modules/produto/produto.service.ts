import Produto from "./produto.model.js"
import type {
    ICreateProdutoDTO,
    IUpdateProdutoDTO
} from "./produto.types.js";

class ProdutoService {

    public async create(data:ICreateProdutoDTO) {
        const produto = await Produto.create({
            nome: data.nome,
            descricao: data.descricao,
            preco: data.preco,
            status: data.status,
            subCategoria: data.subCategoria,
            imagem: data.imagem,
            ingredientes: data.ingredientes
        });

        return produto;
    }

    public async findAll(){
        return await Produto.find().populate("subCategoria");
    }

    public async findByIdService(id:string){
        return await Produto.findById(id); 
    }

    public async update(id: string, data:IUpdateProdutoDTO){
        return await Produto.findByIdAndUpdate(id, data, {
            returnDocument: 'after',
            runValidators: true,
        });
    }

    public async delete(id: string){
        return await Produto.findByIdAndDelete(id);
    }
}

export default new ProdutoService;