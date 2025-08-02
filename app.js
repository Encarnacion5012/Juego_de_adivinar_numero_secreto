let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
console.log(numeroSecreto);

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}


function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(intentos);

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el numero en: ${intentos} ${(intentos === 1? "intento" : "intentos")}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } 
    
    else{
        //el usuario no acerto
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p', "El numero secreto es menor");
        }
        else{
             asignarTextoElemento('p', "El numero secreto es mayor");
        }
        intentos ++;
        limpiarCaja();    
    }
    return;
}

function limpiarCaja(){
    document.querySelector("#valorUsuario").value = '';
    return;

}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);  
     numeroSecreto = generarNumeroSecreto();
     intentos = 1;
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar intervalo de numero
   condicionesIniciales();
    //generar el numero aleatorio
   
    //deshabitar boton nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
    //inicializar numero de intentos;  

    return;
}

function generarNumeroSecreto() {
    let numeroGenado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(numeroGenado);
    console.log(listaNumerosSorteados);

    //Preguntamos si ya sorteamos todos los numeros 
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los numeros posibles')
    }
    else{

    //si el numero generado esta en la lista 
    if (listaNumerosSorteados.includes(numeroGenado)) {
       return generarNumeroSecreto();
        
    }else{
        listaNumerosSorteados.push(numeroGenado);
        return numeroGenado;
    }
}

}
condicionesIniciales();

