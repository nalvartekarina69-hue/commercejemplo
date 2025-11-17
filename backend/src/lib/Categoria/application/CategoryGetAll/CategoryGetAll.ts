import { Category } from "../../domain/Category";
import { CategoryRepository } from "../../domain/CategoryRepository";


export class CategoryGetAll{
    constructor(private repository:CategoryRepository){}

    async run():Promise<Category[]>{
       return this.repository.getAll()
    }
}