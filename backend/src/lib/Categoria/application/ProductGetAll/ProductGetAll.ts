import { Product } from "../../domain/Category";
import { ProductRepository } from "../../domain/CategoryRepository";

export class ProductGetAll{
    constructor(private repository:ProductRepository){}

    async run():Promise<Product[]>{
       return this.repository.getAll()
    }
}