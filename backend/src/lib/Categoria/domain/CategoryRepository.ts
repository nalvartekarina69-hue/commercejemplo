import { Category } from "./Category";
import { CategoryId } from "./CategoryId";

export interface CategoryRepository{
      create(category:Category): Promise <void>;
      getAll(): Promise <Category[]>;
      getOneById(id:CategoryId): Promise<Category|null>;
      edit(category:Category): Promise<void>; 
      delete(id:CategoryId): Promise<void>;
}