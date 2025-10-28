import { Product } from "./Product";
import { ProductId } from "./ProductId";


export interface ProductRepository{
      create(product:Product): Promise <void>;
      getAll(): Promise <Product[]>;
      getOneById(id:ProductId): Promise<Product|null>;
      edit(product:Product): Promise<void>; 
      delete(id:ProductId): Promise<void>;
}