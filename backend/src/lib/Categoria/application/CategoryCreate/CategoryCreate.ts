
import { Category } from "../../domain/Category";
import { CategoryDescription } from "../../domain/CategoryDescription";
import { CategoryId } from "../../domain/CategoryId";
import { CategoryName } from "../../domain/CategoryName";
import { CategoryRepository } from "../../domain/CategoryRepository";
import { CategorySubcategory } from "../../domain/CategorySubcategory";

export class CategoryCreate{
    constructor( private repository: CategoryRepository){}

    async run(
        id:string,
        name:string,
        description:string,
        subcategory:string,
        
    ):Promise<void>{
        const category = new Category(
            new CategoryId(id),
            new CategoryName(name),
            new CategoryDescription(description),
            new CategorySubcategory(subcategory)
        );
        return this.repository.create(category)
    }
}