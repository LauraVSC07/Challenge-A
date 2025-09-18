let listaDeAmigos = [];

// Función para agregar amigos
function agregarAmigo() {
    let nombre = document.getElementById('amigo').value;

    if (nombre === "") {
        alert("Por favor ingresa un nombre válido");
        return;
    }

    listaDeAmigos.push(nombre);
    mostrarLista();
    document.getElementById('amigo').value = "";
}

// Mostrar los nombres en pantalla
function mostrarLista() {
    let listaHTML = document.getElementById('listaAmigos');
    listaHTML.innerHTML = "";

    for (let i = 0; i < listaDeAmigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = listaDeAmigos[i];
        listaHTML.appendChild(li);
    }
}

// Función para sortear
function sortearAmigo() {
    if (listaDeAmigos.length < 2) {
        alert("Debe haber al menos 2 amigos para jugar");
        return;
    }

    // Copia de la lista para evitar repeticiones
    let amigosDisponibles = [...listaDeAmigos];
    let resultadoHTML = document.getElementById('resultado');
    resultadoHTML.innerHTML = "";

    listaDeAmigos.forEach(amigo => {
        // Evitar que alguien se asigne a sí mismo
        let posibles = amigosDisponibles.filter(a => a !== amigo);

        if (posibles.length === 0) {
            alert("Ups, el sorteo no se pudo completar. Intenta de nuevo.");
            resultadoHTML.innerHTML = "";
            return;
        }

        // Escoger un amigo secreto al azar
        let indice = Math.floor(Math.random() * posibles.length);
        let amigoSecreto = posibles[indice];

        // Mostrar el resultado
        let li = document.createElement("li");
        li.textContent = `${amigo} → ${amigoSecreto}`;
        resultadoHTML.appendChild(li);

        // Eliminar de la lista de disponibles
        amigosDisponibles = amigosDisponibles.filter(a => a !== amigoSecreto);
    });
}
