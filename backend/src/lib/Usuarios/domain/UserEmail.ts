export class UserEmail{
    value:string
    constructor(value:string){
        this.value = value;
        this.validar()
    }
    private validar(){
        if(!this.value.includes("@") || !this.value.includes(".")){
            throw new Error('El correo debe contener "@" y "." para ser válido')
        }
    }
}