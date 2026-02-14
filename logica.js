// 7. La funcion se ejecuta al usuario presionar el boton
function sumar (){
    //8. Se obtienen los valores escritos por el usuario
    // Obtiene los valores ingresados a traves del ID por el usuario en la capa de presentación del archivo index
    let a = parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);
    //9. 
    //Envia los datos a la capa de datos
    let resultado = obtenerresultado (a, b);
    //12. recibe el resultado desde la capa de datos y se envía de vuelta a la capa de presentación
    //Muestra el resultado en la interfaz
    document.getElementById("resultado").innerText = "Resultado: " + resultado;
}

