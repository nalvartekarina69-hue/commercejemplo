import { ProductCantidad } from './ProductCantidad';
import { ProductCategory } from './ProductCategory';
import { ProductDescription } from './ProductDescription';
import { ProductId } from './ProductId';
import { ProductName } from './ProductName';

export class Product{
    id: ProductId
    name: ProductName
    description: ProductDescription
    cantidad: ProductCantidad
    category: ProductCategory

    constructor(id:ProductId, name:ProductName, description:ProductDescription, cantidad:ProductCantidad, category: ProductCategory){
        this.id = id
        this.name = name
        this.description = description
        this.cantidad = cantidad
        this.category = category
    }
}