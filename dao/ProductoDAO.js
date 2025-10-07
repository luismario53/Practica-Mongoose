
import Producto from '../models/Producto.js'

class ProductoDAO {
    constructor() {}

    async crearProducto(productoData) {

        try {
            const producto = new Producto(productoData)
            return await producto.save();
        } catch (error) {
            console.error(error)            
        }
    }

    async obtenerProductoPorId(id) {
        try {
            return await Producto.findById(id)
        } catch (error) {
            console.error(error)            
        }
    }

    async obtenerProductos(limit = 10) {
        return Producto.find().limit(limit)
    }

    async actualizarProductoPorId(id, data) {
        return await Producto.findByIdAndUpdate(id, data, {new: true})
    }

    async eliminarProductoPorId(id) {
        return await Producto.findByIdAndDelete(id);
    }
}

export default new ProductoDAO()