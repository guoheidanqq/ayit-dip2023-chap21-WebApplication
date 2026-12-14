export class Document{
    constructor(name,type){
        if(new.target === Document){
               throw new TypeError("Cannot construct Document instances directly"); 
        }
        this.name = name;
        this.type = type;
    }
}