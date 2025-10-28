
import { Category } from "../domain/Category";
import { CategoryId } from "../domain/CategoryId";
import { CategoryRepository} from "../domain/CategoryRepository";


export class CategoryInMemory implements CategoryRepository{
    private categories:Category[] =[]

    async create(category:Category): Promise<void> {
        this.categories.push(category)
    }
    async getAll(): Promise<Category[]>{
        return this.categories;
    }
    async getOneById(id: CategoryId): Promise<Category | null> {
        return this.categories.find((cate) => cate.id.value === id.value) || null
    }
    async edit(category:Category): Promise<void> {
        const index = this.categories.findIndex((c)=> c.id.value === category.id.value)
        this.categories[index] = category;
    }
    async delete(id:CategoryId): Promise<void> {
        this.categories = this.categories.filter((prod)=>prod.id.value != id.value)
    }
}