window.onload = function () {

    let pedido = new URLSearchParams(window.location.search);

    let nombre = pedido.get("producto");
    let precio = Number(pedido.get("precio"));

    if (nombre && precio) {

        let iva = precio * 0.13;
        let total = precio + iva;

        document.getElementById("producto").value = nombre;
        document.getElementById("precio").value = "₡" + precio.toLocaleString();

        document.getElementById("iva").value =
            "₡" + iva.toFixed(2);

        document.getElementById("total").value =
            "₡" + total.toFixed(2);
    }

}