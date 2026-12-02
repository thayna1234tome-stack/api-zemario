import mongoose, { Schema } from "mongoose";
import type { IProduto } from "./produto.types.js";

const produtoSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },
    descricao: {
        type: String,
        required: true
    },
    preco: {
        type: Number,
        required: true
    },
    status: {
        type: Boolean,
        required: true
    },
    subCategoria: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'SubCategoria',
        required: true
    },
    imagem: {
        type: String,
        required: true
    },
    ingredientes: {
        type: String,
        required: true
    },
})

const Produto = mongoose.model<IProduto>('Produto', produtoSchema);

export default Produto