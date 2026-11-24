import mongoose, { Schema } from "mongoose";
import type { ISubCategoria } from "./subCategoria.types.js";

const subCategoriaSchema = new mongoose.Schema({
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
    categoria: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Categoria',      
        required: true
    },
    status: {
        type: Boolean,
        required: true
    }
})

const SubCategoria = mongoose.model<ISubCategoria>('SubCategoria', subCategoriaSchema);

export default SubCategoria