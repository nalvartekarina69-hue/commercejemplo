import { Product } from "../domain/Product";
import { ProductId } from "../domain/ProductId";
import { ProductRepository } from "../domain/ProductRepository";


export class ProductInMemory implements ProductRepository{
    private products:Product[] =[]

    async create(product:Product): Promise<void> {
        this.products.push(product)
    }
    async getAll(): Promise<Product[]>{
        return this.products;
    }
    async getOneById(id: ProductId): Promise<Product | null> {
        return this.products.find((prod) => prod.id.value === id.value) || null
    }
    async edit(product:Product): Promise<void> {
        const index = this.products.findIndex((p)=> p.id.value === product.id.value)
        this.products[index] = product;
    }
    async delete(id: ProductId): Promise<void> {
        this.products = this.products.filter((prod)=>prod.id.value != id.value)
    }
}