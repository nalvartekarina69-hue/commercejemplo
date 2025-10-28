import { Product } from "../../domain/Category";
import { ProductErrorValue } from "../../domain/CategoryErrorValue";
import { ProductId } from "../../domain/CategoryId";
import { ProductRepository } from "../../domain/CategoryRepository";

export class ProductGetOneById{
    constructor(private repository: ProductRepository){}

    async run(id:string):Promise<Product>{
       const product = await this.repository.getOneById(new ProductId(id));
       if(!product) throw new ProductErrorValue("Producto no encontrado")
       return product 
    }
}