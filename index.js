import { executionAsyncResource } from 'async_hooks';

function tratarErro(erro){
   
    throw new Error(chalk.red(erro.code,'Esse arquivo não existe'));
   
    import fs from 'fs';
import chalk from 'chalk';
import { executionAsyncResource } from 'async_hooks';
import { executionAsyncResource } from 'async_hooks';

function tratarErro(erro){
   
    throw new Error(chalk.red(erro.code,'Esse arquivo não existe'));
   
}

// async ^ await
//
async function pegaArquivo(caminhoDoArquivo){

    try{
        const enconding = 'utf-8';
        const texto = await fs.promises.readFile(caminhoDoArquivo,enconding)
        //console.log(chalk.green(texto));
        return extraiLinks(texto)
    } catch(erro){
        tratarErro(erro)
    }

}
//('./mooks/texto.md')

export default pegaArquivo;
