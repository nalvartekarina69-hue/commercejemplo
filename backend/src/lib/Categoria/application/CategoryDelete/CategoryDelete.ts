
import { CategoryId } from "../../domain/CategoryId";
import { CategoryRepository } from "../../domain/CategoryRepository";

export class CategoryDelete{
    constructor(private repository:CategoryRepository){}

    async run(id:string):Promise<void>{
        await this.repository.delete(new CategoryId(id))
    }
}