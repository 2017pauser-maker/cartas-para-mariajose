function abrirCarta(numero) {

    // Cerrar todas las cartas
    const cartas = document.querySelectorAll(".contenido");

    cartas.forEach(carta => {
        if(carta.id !== "carta" + numero){
            carta.style.maxHeight = null;
        }
    });

    // Abrir o cerrar la carta seleccionada
    const carta = document.getElementById("carta" + numero);

    if(carta.style.maxHeight){
        carta.style.maxHeight = null;
    }else{
        carta.style.maxHeight = carta.scrollHeight + "px";
    }

}