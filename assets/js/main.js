
//var , let , const
nombre = "Nicolas";
edad = 41

const btnGuardar = document.getElementById("btnGuardar");
btnGuardar.addEventListener("click",function(e){
    e.preventDefault();
    
    let email = document.getElementById("txtEmail").value;

    let nombre = document.getElementById("txtNombre").value;

    let password  = document.getElementById("txtPassword").value;

    let usuario = {
        email,
        nombre,
        password
    }

    console.log(usuario);

})