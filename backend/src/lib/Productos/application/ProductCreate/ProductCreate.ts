import { Product } from "../../domain/Product";
import { ProductCantidad } from "../../domain/ProductCantidad";
import { ProductCategory } from "../../domain/ProductCategory";
import { ProductDescription } from "../../domain/ProductDescription";
import { ProductId } from "../../domain/ProductId";
import { ProductName } from "../../domain/ProductName";
import { ProductRepository } from "../../domain/ProductRepository";

export class ProductCreate{
    constructor( private repository: ProductRepository){}

    async run(
        id:string,
        name:string,
        description:string,
        cantidad:string,
        categoria:string
        
    ):Promise<void>{
        const product = new Product(
            new ProductId(id),
            new ProductName(name),
            new ProductDescription(description),
            new ProductCantidad(cantidad),
            new ProductCategory(categoria)
        );
        return this.repository.create(product)
    }
}