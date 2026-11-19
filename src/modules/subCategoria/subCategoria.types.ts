export interface ISubCategoria {
    nome: string,
    descricao: string,
    codigo: string,
    categoria: string,
    status: boolean
}

export interface ICreateSubCategoriaDTO {
    nome: string,
    descricao: string,
    codigo: string,
    categoria: string,
    status: boolean
}

export interface IUpdateSubCategoriaDTO {
    nome: string,
    descricao: string,
    codigo: string,
    status: boolean
}