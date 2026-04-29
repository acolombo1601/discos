'use strict';

/*
 * APELLIDO, NOMBRE | APELLIDO, NOMBRE
 */

// Ejemplo de la estructura de un disco:
// let disco = {
//     Nombre: 'El lado oscuro de la Programación',
//     Autor: 'Los Programadores Anónimos',
//     Codigo: 1,
//     Pistas: [
//         {
//             Nombre: 'Esa cajita loca llamada variablecita',
//             Duracion: 200,
//         },
//         {
//             Nombre: 'Nunca quise ser un NaN',
//             Duracion: 180,
//         },
//         {
//             Nombre: 'No quiero programar',
//             Duracion: 90,
//         },
//         {
//             Nombre: 'Bajo presión',
//             Duracion: 240,
//         },
//         {
//             Nombre: 'La odisea de las variables privadas',
//             Duracion: 120,
//         },
//         {
//             Nombre: 'Sr. Programador',
//             Duracion: 720,
//         },
//     ],
// };

// Discos:
let discos = [];

// Funciones para Cargar:
function cargar() {
    let nuevoDisco = {
        nombre: validarString('Ingrese el nombre del disco'),
        banda: validarString('Ingrese el nombre del autor o la banda'),
        codigo: validarCodigo('Ingrese el código númerico'),
        pistas: []
    };

    cargarPista(nuevoDisco.pistas);

    discos.push(nuevoDisco);
    console.log(nuevoDisco);
}

function cargarPista(pistas){
    let nuevaPista;
    do {
        nuevaPista = {
        nombre: validarString('Ingrese el nombre de la pista'),
        duracion: validarDuracion('Ingrese la duracion en segundos')
        };
        pistas.push(nuevaPista);
    } while (confirm('¿Desea agregar otra pista?'))
}

// Función Mostrar:
function mostrar() {
    let html = '';
    let duracionTotal;
    html += `<h2>Discos Cargados (${discos.length})</h2> <div class="col-12">`
    for (let i = 0; i < discos.length; i++) {
        duracionTotal = calcularDuracion(i);
        html += `<div class="discos col-2">
                    <h3>${discos[i].nombre} (${duracionTotal} mins)</h3>
                    <ul>
                        <li>Autor/Banda: ${discos[i].banda}</li>
                        <li>Código: ${discos[i].codigo}</li>
                    </ul>
                    <h4>Pistas (${discos[i].pistas.length})</h4>
                    <ul>`;
        for (let j = 0; j < discos[i].pistas.length; j++) {
        html += `<li>${discos[i].pistas[j].nombre} - `;
        if (discos[i].pistas[j].duracion > 180){
            html += `<strong>${discos[i].pistas[j].duracion} segundos</strong></li>`;
        } else{
            html += `${discos[i].pistas[j].duracion} segundos</li>`;
        }
        }
        html += `</ul>`;

        html += `</div>`;
    }
    html += `</div>`;

    // Si modificaste el nombre de la variable para ir armando la cadena, también hacelo acá:
    document.getElementById('info').innerHTML = html; // <--- ahí es acá
}



//validaciones:
function validarString(texto){
    let valor = prompt(texto);
    while(valor == undefined || valor == '' || valor == ' '){
        alert('El valor que intenta ingresar es inválido');
        valor = prompt(texto);
    }
    return valor;
}

function validarCodigo(texto){
    let valor = parseInt(prompt(texto));
    for (let i = 0; i < discos.length; i++){
        while(discos[i].codigo == valor || valor < 1 || valor > 999 || isNaN(valor)){
            alert('El código debe ser un valor númerico único entre 1 y 999, intentelo otra vez');
            valor = parseInt(prompt(texto));
        }
    }
    return valor;
}

function validarDuracion(texto){
    let valor = parseInt(prompt('Ingrese la duración de la pista'));
    while(valor < 0 || valor > 7200 || isNaN(valor)){
        alert('El valor debe ser un número entre 0 y 7200');
        valor = parseInt(prompt('Ingrese la duración de la pista'));
    }
    return valor;
}

/* Funciones de calculo */

function calcularDuracion(indice) {
    let total = 0;
    for (let i in discos[indice].pistas){
        total += discos[indice].pistas[i].duracion;
    }
    total /= 60;
    return total;
}

