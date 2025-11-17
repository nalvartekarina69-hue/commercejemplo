import { Category } from "../../domain/Category";
import { CategoryErrorValue } from "../../domain/CategoryErrorValue";
import { CategoryId } from "../../domain/CategoryId";
import { CategoryRepository } from "../../domain/CategoryRepository";


export class CategoryGetOneById{
    constructor(private repository:CategoryRepository){}

    async run(id:string):Promise<Category>{
       const category = await this.repository.getOneById(new CategoryId(id));
       if(!category) throw new CategoryErrorValue("Categoria no encontrada")
       return category
    }
}