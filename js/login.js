// REGISTRO DE USUARIOS
let formularioRegistro = document.getElementById("formRegistro");

if (formularioRegistro) {
    formularioRegistro.addEventListener("submit", function(event) {
        event.preventDefault();

        let nombre = document.getElementById("nombre").value;
        let correo = document.getElementById("correo").value;
        let contrasena = document.getElementById("contrasena").value;

        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        let existe = usuarios.find(usuario => usuario.correo === correo);

        if (existe) {
            alert("Este correo ya está registrado.");
            return;
        }

        let nuevoUsuario = {
            nombre: nombre,
            correo: correo,
            contrasena: contrasena,
            rol: "cliente"
        };

        usuarios.push(nuevoUsuario);

        localStorage.setItem("usuarios", JSON.stringify(usuarios));

        alert("Registro exitoso. Ahora puedes iniciar sesión.");

        window.location.href = "login.html";
    });
}


// INICIO DE SESIÓN
let formularioLogin = document.getElementById("formLogin");

if (formularioLogin) {
    formularioLogin.addEventListener("submit", function(event) {
        event.preventDefault();

        let correo = document.getElementById("correoLogin").value;
        let contrasena = document.getElementById("contrasenaLogin").value;

        // CUENTA DE ADMINISTRADOR
        if (correo === "admin@farmasalud.com" &&
            contrasena === "admin123") {

            localStorage.setItem("usuarioActivo", JSON.stringify({
                nombre: "Administrador",
                rol: "admin"
            }));

            alert("Inicio de sesión correcto.");

            window.location.href = "index.html";
            return;
        }

        // CUENTA DE CLIENTE
        let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        let usuarioEncontrado = usuarios.find(usuario =>
            usuario.correo === correo &&
            usuario.contrasena === contrasena
        );

        if (usuarioEncontrado) {
            localStorage.setItem("usuarioActivo", JSON.stringify(usuarioEncontrado));

            alert("Inicio de sesión correcto.");

            window.location.href = "index.html";

        } else {
            alert("Correo o contraseña incorrectos.");
        }
    });
}