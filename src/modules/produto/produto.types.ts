export interface IProduto {
    nome: string,
    descricao: string,
    preco: number,
    status: boolean,
    subCategoria: string,
    imagem: string,
    ingredientes: string,
}

export interface ICreateProdutoDTO {
    nome: string,
    descricao: string,
    preco: number,
    status: boolean,
    subCategoria: string,
    imagem: string,
    ingredientes: string,
}

export interface IUpdateProdutoDTO {
    nome: string,
    descricao: string,
    preco: number,
    status: boolean,
    imagem: string,
    ingredientes: string,
}