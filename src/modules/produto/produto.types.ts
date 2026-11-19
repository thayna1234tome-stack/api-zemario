export interface IProduto {
    nome: string,
    descricao: string,
    preco: number,
    status: boolean,
    subCategoria: string
}

export interface ICreateProdutoDTO {
    nome: string,
    descricao: string,
    preco: number,
    status: boolean,
    subCategoria: string
}

export interface IUpdateProdutoDTO {
    nome: string,
    descricao: string,
    preco: number,
    status: boolean,
}