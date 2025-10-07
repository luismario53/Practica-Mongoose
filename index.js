
import { conectar, desconectar} from './config/db.js'
import ProductoDAO from './dao/ProductoDAO.js'
import VentaDAO from './dao/VentaDAO.js'

(async function () {
    try {
    
        await conectar().then(() => console.log('Conexion establecida con exito')).catch((error) => console.error(error))

        const respCreate = await ProductoDAO.crearProducto({nombre: 'Galletas', precio: 17.90, cantidad: 1000})
        console.log('Producto insertado', respCreate)

        await ProductoDAO.crearProducto({nombre: 'Sabritas', precio: 25.50, cantidad: 1000})
        await ProductoDAO.crearProducto({nombre: 'Coca Cola', precio: 25.90, cantidad: 1000})
        await ProductoDAO.crearProducto({nombre: 'Paleta', precio: 1, cantidad: 1000})

        let producto = await ProductoDAO.obtenerProductoPorId(respCreate._id)
        console.log('Producto', producto)

        let productos = await ProductoDAO.obtenerProductos()
        console.log('Listado de productos', productos)

        const venta = await VentaDAO.crearVenta({total: 0, iva: 0, productosVenta: []})
        console.log('Venta creada', venta)

        const ventaProductos = await VentaDAO.agregaProductosAVenta(venta._id, [
            {idProducto: respCreate._id, nombre: respCreate.nombre, precio: respCreate.precio, cantidad: respCreate.cantidad}
        ])
        console.log('Venta con productos', ventaProductos)


        await desconectar().then(() => console.log('Desconectado correctamente')).catch((error) => console.error(error))
    } catch (error) {
        console.error(error)
    }
})()


