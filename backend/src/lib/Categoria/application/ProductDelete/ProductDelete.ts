import { ProductId } from "../../domain/CategoryId";
import { ProductRepository } from "../../domain/CategoryRepository";

export class ProductDelete{
    constructor(private repository:ProductRepository){}

    async run(id:string):Promise<void>{
        await this.repository.delete(new ProductId(id))
    }
}