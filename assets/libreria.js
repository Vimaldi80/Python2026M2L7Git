$(document).ready(function(){

    // Cambiar color de los elementos de la lista
    $("#miLista li").css("color", "blue");

    // Agregar un cuarto elemento
    $("#miLista").append("<li>Elemento 4</li>");

    // Evento del botón
    $("#btnToggle").click(function(){

        if($("#miLista").is(":visible")){
            $("#miLista").hide();
            $("#btnToggle").text("Mostrar lista");
        } else {
            $("#miLista").show();
            $("#btnToggle").text("Ocultar lista");
        }

    });

});