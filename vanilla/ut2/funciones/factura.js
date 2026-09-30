'use strict'

const factura = (nombreProducto="Producto", precio=100, impuesto=21) => {
    if (isNaN(precio) || isNaN(impuesto)) {
        console.log("Error: El precio y el impuesto deben ser números.");
        return;
    }
    const total = precio + (precio * impuesto / 100);
    return total;
}