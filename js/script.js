// No momento em que a página abrir, seram executados os comandos a seguir
// Vamos adicionar um evento a janela do navegador que irá observar a rolagem da página
// document.body.style.backgroundImage="url(../img/fundo2.jpg)"
window.addEventListener("scroll",()=>{
    let pos = window.scrollY;
    console.log(pos);
    if(pos < 875){
        document.body.style.backgroundImage="url(../img/cafesfundo.jpg)"
    }
    else if(pos < 2242){
        document.body.style.backgroundImage="url(../img/lanchesfundo.jpg)"
    }
    else if(pos < 3640){
        document.body.style.backgroundImage="url(../img/docesfundo.jpg)"
    }
    else if(pos < 4968){
        document.body.style.backgroundImage="url(../img/bebidasfundo.jpg)"
    }
    else if(pos > 4970){
        document.body.style.backgroundImage="url(../img/fundo5.jpg)"
    }
})