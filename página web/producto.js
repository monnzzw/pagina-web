function irPedido(nombre, precio) {

    window.location.href =
        "pedidos.html?producto=" + encodeURIComponent(nombre) +
        "&precio=" + precio;

}