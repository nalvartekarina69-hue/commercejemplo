export class UserEmail{
    value:string
    constructor(value:string){
        this.value = value;
        this.validar()
    }
    private validar(){
        if(this.value.includes("@") || this.value.includes(".")){
            throw new Error("Este no es un correo válido")
        }
    }
}