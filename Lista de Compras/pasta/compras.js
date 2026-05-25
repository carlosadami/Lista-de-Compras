const botao = document.getElementById("adicionar");

const lista = document.getElementById("lista");

botao.addEventListener("click", function(){

    const item = document.getElementById("item").value.trim();

    if(item !== ""){

        const li = document.createElement("li");

        li.innerText = item + " ";

        const excluir = document.createElement("button");

        excluir.innerText = "Excluir";

        excluir.addEventListener("click", function(){
            li.remove();
        });

        li.appendChild(excluir);

        lista.appendChild(li);

        document.getElementById("item").value = "";
    }

});