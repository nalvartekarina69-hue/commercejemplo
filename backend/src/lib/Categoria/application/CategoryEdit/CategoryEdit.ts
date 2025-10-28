import e from "express";
import { Category } from "../../domain/Category";
import { CategoryId } from "../../domain/CategoryId";
import { CategoryRepository } from "../../domain/CategoryRepository";
import { CategoryName } from "../../domain/CategoryName";
import { CategoryDescription } from "../../domain/CategoryDescription";
import { CategorySubcategory } from "../../domain/CategorySubcategory";


export class CategoryEdit{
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