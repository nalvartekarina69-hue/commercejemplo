import { User } from "../../domain/User";
import { UserId } from "../../domain/UserId";
import { UserRepository } from "../../domain/UserRepository";
import { UserErrorValue } from "../../domain/UserErrorValue";

export class UserGetOneById{
    constructor(private repository:UserRepository){}

    async run(id:string):Promise<User>{
       const user = await this.repository.getOneById(new UserId(id));
       if(!user) throw new UserErrorValue("Usuario no encontrado")
       return user 
    }
}