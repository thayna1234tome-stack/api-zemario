export interface ICategoria {
    nome: string,
    descricao: string,
    codigo: string,
    status: boolean
}

export interface ICreateCategoriaDTO {
    nome: string,
    descricao: string,
    codigo: string,
    status: boolean
}

export interface IUpdateCategoriaDTO {
    nome: string,
    descricao: string,
    codigo: string,
    status: boolean
}