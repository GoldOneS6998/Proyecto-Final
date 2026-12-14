const {productoDB} = require("./Conexion");
const Producto = require("../class/Producto");

function validar(producto){
    var validar = false;
    if (producto.nombre != undefined && producto.cantidad != undefined && producto.precio != undefined) {
        validar = true;
    }
    return validar;
}
async function mostrarProducto(){
    const productos = await productoDB.get();
    const productosValidos = [];
    productos.forEach(producto => {
        const producto1 = new Producto({id:producto.id, ...producto.data()});
        if(validar(producto1.datos)){
            productosValidos.push(producto1.datos);
        }
    });
    return productosValidos;
}
async function buscarPorIdProduct(id) {
    var productoValidado;
    const producto = await productoDB.doc(id).get();
    if (!producto.exists) return undefined;
    const producto1 = new Producto({id:producto.id, ...producto.data()});
    if (validar(producto1.datos)) {
        productoValidado = producto1.datos;
    }
    return productoValidado;
}
async function nuevoProducto(data) {
    const producto1 = await new Producto(data);
    var productoValidado = {};
    var productSave = false;
    if(validar(producto1.datos)){
        productoValidado = producto1.datos;
        await productoDB.doc().set(productoValidado);
        productSave = true;
    }
    return productSave;
}
async function updateProductos(data) {
    const producto = new Producto(data);
    if (!data.id || !validar(producto.datos) || !await buscarPorIdProduct(data.id)) return false;
    const { nombre, cantidad, precio } = producto.datos;
    await productoDB.doc(data.id).update({ nombre, cantidad, precio });
    return true;
}

async function borrarProducto(id) {
    if (!await buscarPorIdProduct(id)) return false;
    await productoDB.doc(id).delete();
    return true;
}

module.exports ={
    mostrarProducto,
    nuevoProducto,
    borrarProducto,
    updateProductos,
    buscarPorIdProduct
}
