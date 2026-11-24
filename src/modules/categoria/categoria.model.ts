import mongoose, { Schema } from "mongoose";
import type { ICategoria } from "./categoria.types.js";

const categoriaSchema = new mongoose.Schema({
    nome: {
        type: String,
        required: true
    },
    descricao: {
        type: String,
        required: true
    },
    codigo: {
        type: String,
        required: true
    },   
    status: {
        type: Boolean,
        required: true
    }
})

const Categoria = mongoose.model<ICategoria>('Categoria', categoriaSchema);

export default Categoria