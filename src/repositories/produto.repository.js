
import db from "../config/database.js"

db.run(`
    CREATE TABLE IF NOT EXISTS produto(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL UNIQUE,
    valor TEXT NOT NULL,
    tipo TEXT NOT NULL
    )
`);/**executa linhas de comando sql pra verificar se a database está rodando. usar cráses `` 
boa prática, comando de SQL em maiusculo, e nome da "variavel".
id, nome, valor, tipo são atributos/colunas do banco de dados
*/

function findAllProdutoRepository(){
        return new Promise((resolve,reject)=>{
            db.all(
                `SELECT * FROM produto`,
                [],
                (error, rows) => {
                    if(error){
                        reject(error);
                   }else{
                        resolve(rows);
                   }
                }
            );
        });
};

export default{
    findAllProdutoRepository
}
