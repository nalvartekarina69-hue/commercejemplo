import { CategoryDescription } from "./CategoryDescription"
import { CategoryId } from "./CategoryId"
import { CategoryName } from "./CategoryName"
import { CategorySubcategory } from "./CategorySubcategory"


export class Category{
    id: CategoryId
    name: CategoryName
    subcategory:CategorySubcategory
    description: CategoryDescription
   

    constructor(id:CategoryId, name:CategoryName, description:CategoryDescription, subcategory:CategorySubcategory){
        this.id = id
        this.name = name
        this.description = description
        this.subcategory = subcategory        
    }
}