
import Venta from "../models/Venta.js";

class VentaDAO {
    constructor() {}

    async crearVenta(ventaData) {

        try {
            const venta = new Venta(ventaData)
            return await venta.save();
        } catch (error) {
            console.error(error)            
        }
    }

    async agregaProductosAVenta(idVenta, productos) {
        try {
            const venta = await Venta.findById(idVenta)
            if(!venta) {
                throw new Error('No se encontro la venta')
            }

            venta.productosVenta.push(
                ...productos.map(producto => ({
                    idProducto: producto.idProducto,
                    descripcion: producto.descripcion,
                    precioVenta: producto.precio,
                    cantidad: producto.cantidad,
                    subtotal: producto.precio * producto.cantidad
                }))
            )
            return await venta.save()
        } catch (error) {
            console.error(error)            
        }
    }


}
export default new VentaDAO()