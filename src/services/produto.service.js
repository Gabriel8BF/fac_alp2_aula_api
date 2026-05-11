
import produtoRepository from "../repositories/produto.repository.js";

async function findAllProdutoService(){//async tells the code the function is async and will have to wait for some promises b4 being able to go forward 
    const produtos = await produtoRepository.findAllProdutoRepository();// await tell the function to wait for the promise to be fulfilled 
    return produtos;
}
export default{
    findAllProdutoService
}