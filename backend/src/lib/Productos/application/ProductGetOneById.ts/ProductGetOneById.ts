import { Product } from "../../domain/Product";
import { ProductErrorValue } from "../../domain/ProductErrorValue";
import { ProductId } from "../../domain/ProductId";
import { ProductRepository } from "../../domain/ProductRepository";

export class ProductGetOneById{
    constructor(private repository: ProductRepository){}

    async run(id:string):Promise<Product>{
       const product = await this.repository.getOneById(new ProductId(id));
       if(!product) throw new ProductErrorValue("Producto no encontrado")
       return product 
    }
}