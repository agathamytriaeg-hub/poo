class Produto{
    constructor(){
        this.nomeDisplay = document.querySelector('#card-nome');
        this.preview = document.querySelector('#card-preview');

        this.estaAtivo = true;

        this.preview.addEventListener('contextmenu', (event) => {
            event.preventDefault();

            this.alternarStatus();

            console.log(this.estaAtivo);
        });
    }

    atualizarTexto(novoTexto){
        this.nomeDisplay.innerText = novoTexto;
    }

    mudarCor(novaCor) {
        this.preview.style.backgroundColor = novaCor;
    }

    alternarStatus(){
    this.estaAtivo = !this.estaAtivo;
}
}

const produto = new Produto();

document.querySelector('#in-nome').addEventListener('input', (event)=>{
    produto.atualizarTexto(event.target.value);
});

document.querySelector('#in-cor').addEventListener('input', (event)=>{
    produto.mudarCor(event.target.value);

});
