let itens = []
let continuar = true

function exibirItens(itens){
    if (itens.length === 0){
        console.log(`Ainda não há nada aqui... Adicione um item na lista apertando "1" no menu.`);
    } else {
        let i = 1
        for (let item of itens){
            console.log(`${i++}: ${item}`);
        }
    }
}

while(continuar){
    let opcao = Number(prompt(`Boas vindas à sua lista de compras!

O que você deseja fazer? (digite o número da opção desejada)
        
1. Adicionar item
2. Remover item
3. Listar itens
4. Renomear/atualizar item
5. Sair`
));

    switch(opcao){

        case 1:
            console.clear();
            let adicionarItem = (prompt("Qual item você deseja adicionar?"))
            itens.push(adicionarItem)
            console.log(`${adicionarItem} foi adicionado com sucesso!`);
            console.log("Lista atual:");
            exibirItens(itens)
            break

        case 2:
            console.clear()
            exibirItens(itens)
            let indiceItem = Number(prompt("Digite qual o índice do item que você deseja remover da lista: "))
            itens.splice(indiceItem-1, 1)
            console.clear()
            console.log(`O número ${indiceItem} foi removido com sucesso da sua lista!`);
            console.log("Lista atual:");
            exibirItens(itens)
            break

        case 3:
            console.clear()
            console.log("Lista atual:");
            exibirItens(itens)
            break

        case 4:
            console.clear()
            exibirItens(itens)
            let atualizarIndice = Number(prompt("Digite qual o índice que você deseja renomear/atualizar: "))
            let atualizarValor = String(prompt(`Digite o novo valor do indíce: `))
            itens[atualizarIndice - 1] = atualizarValor
            console.clear()
            console.log("Lista atualizada! A sua nova lista é:");
            exibirItens(itens)
            break


        case 5:
            continuar = false
            break

        default:
            console.clear()
            console.log("Opção inválida.");
    }
}

