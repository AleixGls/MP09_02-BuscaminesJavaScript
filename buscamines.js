// Importar el modulo nativo readline para leer comandos por consola
const readline = require('node:readline');

// Crear la interfaz para leer y escribir por consola
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Constantes del tablero
const filas = 6;
const columnas = 10;
const letras = ['A', 'B', 'C', 'D', 'E', 'F'];

// Generar el tablero
// · = Casilla sin descubrir
// " " = Casilla descubierta sin minas alrededor
// 1-8 = Numero de minas adyacentes
// # = Bandera
// * = Mina (solo se muestra en los trucos y al finalizar)

// Generar la matriz principal que sera el tablero
const tablero = Array.from(
    { length: filas },
    () => Array(columnas).fill('·')
);

// Generar la matriz de minas
// true = Hay mina en esa posicion
// false = No hay mina en esa posicion
const minas = Array.from(
    { length: filas },
    () => Array(columnas).fill(false)
);

// Colocar las minas por cuadrantes
// Superior izquierdo
colocarMinas(minas, 0, 3, 0, 5);

// Superior derecho
colocarMinas(minas, 0, 3, 5, 10);

// Inferior izquierdo
colocarMinas(minas, 3, 6, 0, 5);

// Inferior derecho
colocarMinas(minas, 3, 6, 5, 10);

// Variables de la partida
let esPrimeraJugada = true;
let mostrarMinas = false;
let haPerdut = false;
let haGuanyat = false;
let movimientos = 0;


// Funcion para colocar las minas entre ciertas filas y columnas
function colocarMinas(
    minas,
    filaInicio,
    filaFin,
    columnaInicio,
    columnaFin
) {

    // Crear el contador de minas colocadas
    let colocadas = 0;

    // Colocar solamente 2 minas en el cuadrante
    while (colocadas < 2) {

        // Seleccionar una fila y una columna aleatorias
        const fila = filaInicio + Math.floor(
            Math.random() * (filaFin - filaInicio)
        );

        const columna = columnaInicio + Math.floor(
            Math.random() * (columnaFin - columnaInicio)
        );

        // Comprobar si ya hay una mina en esa posicion
        if (!minas[fila][columna]) {

            // Colocar la mina
            minas[fila][columna] = true;

            // Sumar una mina al contador
            colocadas++;
        }
    }
}


// Funcion para contar las minas que hay alrededor de una casilla
function contarMinasAdyacentes(minas, fila, columna) {

    // Crear el contador de minas
    let contador = 0;

    // Comprobar las casillas de alrededor en un cuadrado 3x3
    for (let desplazamientoFila = -1;
        desplazamientoFila <= 1;
        desplazamientoFila++) {

        for (let desplazamientoColumna = -1;
            desplazamientoColumna <= 1;
            desplazamientoColumna++) {

            // No comprobar la casilla central
            if (
                desplazamientoFila === 0 &&
                desplazamientoColumna === 0
            ) {
                continue;
            }

            // Calcular la posicion que queremos comprobar
            const nuevaFila = fila + desplazamientoFila;
            const nuevaColumna = columna + desplazamientoColumna;

            // Comprobar que la posicion este dentro del tablero
            if (
                nuevaFila >= 0 &&
                nuevaFila < filas &&
                nuevaColumna >= 0 &&
                nuevaColumna < columnas
            ) {

                // Comprobar si hay una mina
                if (minas[nuevaFila][nuevaColumna]) {
                    contador++;
                }
            }
        }
    }

    // Devolver la cantidad de minas alrededor
    return contador;
}


// Funcion para mostrar el estado actual del tablero
function mostrarTablero(tablero, minas, mostrarMinas) {

    // Mostrar la esquina superior izquierda
    let salida = ' ';

    // Mostrar los numeros de las columnas
    for (let columna = 0; columna < columnas; columna++) {
        salida += columna;
    }

    // Si los trucos estan activados, mostrar la segunda cabecera
    if (mostrarMinas) {
        salida += '      ';

        for (let columna = 0; columna < columnas; columna++) {
            salida += columna;
        }
    }

    console.log(salida);

    // Recorrer las filas del tablero
    for (let fila = 0; fila < filas; fila++) {

        // Mostrar la letra de la fila
        salida = letras[fila];

        // Recorrer las columnas del tablero principal
        for (let columna = 0; columna < columnas; columna++) {
            salida += tablero[fila][columna];
        }

        // Si los trucos estan activados, mostrar el segundo tablero
        if (mostrarMinas) {

            salida += '     ';
            salida += letras[fila];

            for (let columna = 0; columna < columnas; columna++) {

                // Mostrar las minas con un *
                if (minas[fila][columna]) {
                    salida += '*';

                // Si no hay mina, mostrar el contenido del tablero
                } else {
                    salida += tablero[fila][columna];
                }
            }
        }

        console.log(salida);
    }
}


// Funcion para mostrar el tablero al finalizar la partida
function mostrarTableroFinal(tablero, minas) {

    // Mostrar los numeros de las columnas
    let salida = ' ';

    for (let columna = 0; columna < columnas; columna++) {
        salida += columna;
    }

    console.log(salida);

    // Recorrer las filas del tablero
    for (let fila = 0; fila < filas; fila++) {

        salida = letras[fila];

        // Recorrer las columnas
        for (let columna = 0; columna < columnas; columna++) {

            // Si hay una mina, mostrarla
            if (minas[fila][columna]) {
                salida += '*';

            // Si no hay mina, mostrar el contenido del tablero
            } else {
                salida += tablero[fila][columna];
            }
        }

        console.log(salida);
    }
}


// Funcion para destapar las casillas y comprobar si una mina explota
function destaparCasilla(
    tablero,
    minas,
    fila,
    columna,
    esPrimeraJugada,
    esJugadaUsuario
) {

    // Comprobar si la posicion esta dentro del tablero
    if (
        fila < 0 ||
        fila >= filas ||
        columna < 0 ||
        columna >= columnas
    ) {
        return false;
    }

    // Comprobar si la casilla ya esta descubierta o tiene bandera
    if (tablero[fila][columna] !== '·') {
        return false;
    }

    // Comprobar si en la casilla hay una mina
    if (minas[fila][columna]) {

        // Si es la primera jugada, mover la mina
        if (esPrimeraJugada) {

            moverMina(minas, fila, columna);

        // Si el usuario ha seleccionado la mina, explota
        } else if (esJugadaUsuario) {

            return true;

        // Si estamos descubriendo casillas mediante recursividad,
        // no hacer nada
        } else {

            return false;
        }
    }

    // Contar las minas adyacentes
    const numeroMinas = contarMinasAdyacentes(
        minas,
        fila,
        columna
    );

    // Actualizar el tablero
    // Si no hay minas alrededor, dejar la casilla vacia
    if (numeroMinas === 0) {
        tablero[fila][columna] = ' ';

    // Si hay minas, mostrar el numero
    } else {
        tablero[fila][columna] = numeroMinas.toString();
    }

    // Si la casilla no tiene minas alrededor,
    // descubrir sus 8 casillas adyacentes
    if (numeroMinas === 0) {

        // Recorrer las filas adyacentes
        for (let desplazamientoFila = -1;
            desplazamientoFila <= 1;
            desplazamientoFila++) {

            // Recorrer las columnas adyacentes
            for (let desplazamientoColumna = -1;
                desplazamientoColumna <= 1;
                desplazamientoColumna++) {

                // Llamar a la misma funcion para repetir el proceso
                // con todas las casillas adyacentes
                destaparCasilla(
                    tablero,
                    minas,
                    fila + desplazamientoFila,
                    columna + desplazamientoColumna,
                    false,
                    false
                );
            }
        }
    }

    // Si no ha habido ninguna explosion, devolver false
    return false;
}


// Funcion para mover una mina a otra posicion
function moverMina(minas, fila, columna) {

    // Eliminar la mina de su posicion original
    minas[fila][columna] = false;

    // Variables para comprobar el cuadrante de la mina
    let filaInicio;
    let filaFin;
    let columnaInicio;
    let columnaFin;

    // Comprobar el cuadrante de la fila
    if (fila < 3) {

        filaInicio = 0;
        filaFin = 3;

    } else {

        filaInicio = 3;
        filaFin = 6;
    }

    // Comprobar el cuadrante de la columna
    if (columna < 5) {

        columnaInicio = 0;
        columnaFin = 5;

    } else {

        columnaInicio = 5;
        columnaFin = 10;
    }

    // Variables para la nueva posicion de la mina
    let nuevaFila;
    let nuevaColumna;

    // Buscar una posicion libre dentro del mismo cuadrante
    do {

        nuevaFila = filaInicio + Math.floor(
            Math.random() * (filaFin - filaInicio)
        );

        nuevaColumna = columnaInicio + Math.floor(
            Math.random() * (columnaFin - columnaInicio)
        );

    } while (
        minas[nuevaFila][nuevaColumna] ||
        (nuevaFila === fila && nuevaColumna === columna)
    );

    // Colocar la mina en su nueva posicion
    minas[nuevaFila][nuevaColumna] = true;
}


// Funcion para poner o quitar banderas del tablero
function gestionarBandera(tablero, fila, columna) {

    // Si no hay bandera, colocarla
    if (tablero[fila][columna] === '·') {

        tablero[fila][columna] = '#';

    // Si ya hay una bandera, quitarla
    } else if (tablero[fila][columna] === '#') {

        tablero[fila][columna] = '·';
    }
}


// Funcion para gestionar los trucos
function gestionarTrampas(mostrarMinas) {

    if (mostrarMinas === false) {

        mostrarMinas = true;
        console.log('Trampas activadas.');

    } else {

        mostrarMinas = false;
        console.log('Trampas desactivadas.');
    }

    return mostrarMinas;
}


// Funcion para mostrar los comandos disponibles
function mostrarAyuda() {

    console.log(`
COMANDOS DISPONIBLES:

A0 - Destapar la casilla A0.
A0 flag - Poner o quitar una bandera.
A0 bandera - Poner o quitar una bandera.

cheat / trampes - Mostrar u ocultar las minas.
help / ajuda - Mostrar esta lista de comandos.
`);
}


// Funcion para comprobar si se ha ganado la partida
function comprobarVictoria(tablero, minas) {

    // Recorrer las filas del tablero
    for (let fila = 0; fila < filas; fila++) {

        // Recorrer las columnas del tablero
        for (let columna = 0; columna < columnas; columna++) {

            // Comprobar si hay una casilla sin descubrir
            // que no contenga una mina
            if (
                !minas[fila][columna] &&
                (
                    tablero[fila][columna] === '·' ||
                    tablero[fila][columna] === '#'
                )
            ) {
                return false;
            }
        }
    }

    // Si no quedan casillas seguras por descubrir, se ha ganado
    return true;
}


// Funcion para leer y procesar el comando del usuario
function leerComando(
    entrada,
    tablero,
    minas,
    esPrimeraJugada,
    mostrarMinas
) {

    // Eliminar espacios y convertir el texto a minusculas
    entrada = entrada.trim().toLowerCase();

    // Comprobar si la entrada esta vacia
    if (entrada.length === 0) {
        console.log('No has introducido ningun comando.');

        return {
            haPerdut: false,
            mostrarMinas: mostrarMinas,
            haRealizadoMovimiento: false
        };
    }

    // Comando para mostrar u ocultar las minas
    if (entrada === 'cheat' || entrada === 'trampes') {

        mostrarMinas = gestionarTrampas(mostrarMinas);

        return {
            haPerdut: false,
            mostrarMinas: mostrarMinas,
            haRealizadoMovimiento: false
        };
    }

    // Comando para mostrar la ayuda
    if (entrada === 'help' || entrada === 'ajuda') {

        mostrarAyuda();

        return {
            haPerdut: false,
            mostrarMinas: mostrarMinas,
            haRealizadoMovimiento: false
        };
    }

    // Separar el comando en partes
    const partes = entrada.split(/\s+/);

    // Comprobar que no haya mas de dos partes
    if (partes.length > 2) {

        console.log('Comando incorrecto.');

        return {
            haPerdut: false,
            mostrarMinas: mostrarMinas,
            haRealizadoMovimiento: false
        };
    }

    // Obtener la posicion
    const posicion = partes[0].toUpperCase();

    // Comprobar que la posicion tenga dos caracteres
    if (!/^[A-F][0-9]$/.test(posicion)) {

        console.log('Posicion incorrecta. Ejemplo: C3');

        return {
            haPerdut: false,
            mostrarMinas: mostrarMinas,
            haRealizadoMovimiento: false
        };
    }

    // Obtener la fila
    const fila = letras.indexOf(posicion[0]);

    // Obtener la columna
    const columna = Number(posicion[1]);

    // Comprobar si la fila existe
    if (fila === -1) {

        console.log('La fila no existe.');

        return {
            haPerdut: false,
            mostrarMinas: mostrarMinas,
            haRealizadoMovimiento: false
        };
    }

    // Comprobar si la columna es correcta
    if (columna < 0 || columna > 9) {

        console.log('La columna debe ser un numero entre 0 y 9.');

        return {
            haPerdut: false,
            mostrarMinas: mostrarMinas,
            haRealizadoMovimiento: false
        };
    }

    // Comprobar si el comando tiene dos partes
    if (partes.length === 2) {

        // Comprobar si es un comando para poner una bandera
        if (partes[1] === 'flag' || partes[1] === 'bandera') {

            gestionarBandera(tablero, fila, columna);

            return {
                haPerdut: false,
                mostrarMinas: mostrarMinas,
                haRealizadoMovimiento: false
            };

        } else {

            console.log('Accion incorrecta. Utiliza flag o bandera.');

            return {
                haPerdut: false,
                mostrarMinas: mostrarMinas,
                haRealizadoMovimiento: false
            };
        }
    }

    // Si el usuario selecciona una casilla con bandera,
    // primero quitar la bandera
    if (tablero[fila][columna] === '#') {

        gestionarBandera(tablero, fila, columna);
    }

    // Comprobar si la casilla esta sin descubrir
    if (tablero[fila][columna] === '·') {

        // Intentar destapar la casilla
        const haPerdut = destaparCasilla(
            tablero,
            minas,
            fila,
            columna,
            esPrimeraJugada,
            true
        );

        return {
            haPerdut: haPerdut,
            mostrarMinas: mostrarMinas,
            haRealizadoMovimiento: true
        };

    } else {

        // Si la casilla ya estaba descubierta, no hacer nada
        return {
            haPerdut: false,
            mostrarMinas: mostrarMinas,
            haRealizadoMovimiento: false
        };
    }
}


// Bucle principal de la partida
async function main() {

    // Mostrar el tablero mientras no se gane ni se pierda
    while (!haPerdut && !haGuanyat) {

        // Mostrar el tablero actual
        mostrarTablero(tablero, minas, mostrarMinas);

        // Pedir un comando al usuario
        const entrada = await new Promise(resolve => {
            rl.question('Escriu una comanda: ', resolve);
        });

        // Leer y procesar el comando
        const resultado = leerComando(
            entrada,
            tablero,
            minas,
            esPrimeraJugada,
            mostrarMinas
        );

        // Actualizar las variables de la partida
        haPerdut = resultado.haPerdut;
        mostrarMinas = resultado.mostrarMinas;

        // Si se ha realizado un movimiento, sumar uno al contador
        if (resultado.haRealizadoMovimiento) {

            movimientos++;

            // Actualizar la primera jugada
            esPrimeraJugada = false;
        }

        // Comprobar si se ha ganado
        if (!haPerdut) {

            haGuanyat = comprobarVictoria(tablero, minas);
        }
    }

    // Mostrar el tablero final con todas las minas
    mostrarTableroFinal(tablero, minas);

    // Mostrar el resultado de la partida
    if (haPerdut) {

        console.log('Has perdut!');

    } else if (haGuanyat) {

        console.log('Has guanyat!');
    }

    // Mostrar el numero de movimientos
    console.log(`Numero de tirades: ${movimientos}`);

    // Cerrar la interfaz de readline
    rl.close();
}


// Iniciar el juego
main().catch(error => {
    console.error('Error en el juego:', error);
    rl.close();
});