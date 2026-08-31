const caminho = process.argv

async function imprimeLista(valida, resultado, nome = '') {
  if (valida === true) {
    console.log(
      chalk.yellow(`Lista de links válida: ${chalk.bgCyan.black(nome)}`)
    )

    await listaValida(resultado)
  } else {
    console.log(
      chalk.yellow(`Lista de links inválida: ${chalk.bgCyan.black(nome)}`)
    )

    console.log(resultado)
  }
}

async function processaTexto(argumentos){
    let caminho = argumentos[2]
    const valida = argumentos[3] === '--valida';
    console.log(valida)
    try{
        fs.lstatSync(caminho)
    } catch (erro){
        if(erro.code === "ENOENT"){
            console.log(chalk.red('Arquivo não existente'))
        }
        return;
    }
    if(fs.lstatSync(caminho).isFile()){
          const resultado = await pegaArquivo(caminho)
          imprimeLista(valida,resultado)
          ;
    }else if(fs.lstatSync(caminho).isDirectory()) {
       const arquivos = await fs.promises.readdir(caminho)
       arquivos.forEach(async(nomeDeArquivo)=>{
        const lista = await pegaArquivo(`${caminho}/${nomeDeArquivo}`)
        imprimeLista(valida,lista,nomeDeArquivo)
    })
       
    }

    processaTexto(caminho)