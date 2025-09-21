let contador = 0; // variável para armazenar o número de cliques

function enviar() {
    contador++; // adiciona 1 a cada clique
    document.getElementById("contador").value = contador; // atualiza o input
    alert("Enviado! Clique nº " + contador); // opcional: alerta mostrando o clique
}
