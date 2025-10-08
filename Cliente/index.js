// Conexicon con el servidor
const socket = io(); 
// Crea la conexión en tiempo real con el servidor de Socket.io.

const usuario = localStorage.getItem("usuario"); 

const chat = document.getElementById("chat"); 

const form = document.getElementById("form"); 

const input = document.getElementById("mensaje"); 

const label = document.getElementById("usuario-label"); 

const listaUsuarios = document.getElementById("usuarios"); 

// Validacion del usuario
if (!usuario) {
  // Si no hay un nombre de usuario guardado (no inició sesión)
  window.location.href = "login.html"; 
  // Redirige al login para forzar que el usuario se identifique
}

label.textContent = usuario;

socket.emit("usuario_conectado", usuario); 
// Envía al servidor el nombre del usuario que acaba de ingresar

// Lista de usuarios que se han conectado
socket.on("usuarios_activos", (usuarios) => {
  // Escucha el evento "usuarios_activos" enviado por el servidor
  listaUsuarios.innerHTML = "<strong>Usuarios conectados:</strong><br>"; 

  usuarios.forEach((u) => {
    // Recorre el arreglo de usuarios conectados recibido desde el servidor
    const item = document.createElement("div"); 
    item.textContent = u;
    listaUsuarios.appendChild(item); // Lo agrega al contenedor en la página
  });
});

// mostrar mensajes enviados anteriormente
socket.on("mensajes", (mensajes) => {
  chat.innerHTML = ""; // 
  mensajes.forEach((msg) => mostrarMensaje(msg)); 
  // Muestra cada mensaje usando la función auxiliar "mostrarMensaje"
});

// Muestra los mensjae nuevos
socket.on("mensaje", (msg) => mostrarMensaje(msg)); 

// ENVÍO DE MENSAJES
form.addEventListener("submit", (e) => {
  e.preventDefault();

  if (input.value.trim() !== "") {
    // Verifica que el mensaje no esté vacío
    socket.emit("mensaje", {
      usuario,
      texto: input.value,
    });

    input.value = "";
  }
});

// Funcion necesaria para mostrar mensajes
function mostrarMensaje(msg) {
  const div = document.createElement("div"); // Crea un nuevo elemento <div> para el mensaje
  div.classList.add("mensaje"); // Se le agrega la clase general de mensaje

  // Aplica un estilo diferente si el mensaje es propio o de otro usuario
  div.classList.add(msg.usuario === usuario ? "propio" : "otro");

  // Inserta el nombre del usuario y el texto del mensaje
  div.innerHTML = `<strong>${msg.usuario}:</strong> ${msg.texto}`;

  chat.appendChild(div); // Agrega el mensaje al contenedor principal del chat

  chat.scrollTop = chat.scrollHeight; 
}

function cambiarUsuario() {
  localStorage.removeItem("usuario"); 
  // Elimina el usuario guardado del almacenamiento local
  window.location.href = "login.html"; 
}
