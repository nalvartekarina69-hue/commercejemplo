export class ProductCantidad{
    value:string
    constructor(value:string){
        this.value = value;
        this.validar()
    }
    private validar(){
        if(this.value.length <=0){
            throw new Error("La cantidad debe ser mayor a 0")
        }
    }
}