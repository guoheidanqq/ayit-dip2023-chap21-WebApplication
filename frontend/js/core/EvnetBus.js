

export class EventBus {
    constructor(){

        this.listeners = new Map();
    }

    addEventListener(eventType,handler){
        if(this.listeners.has(eventType)==false){
            this.listeners.set(eventType,new Set());
        }

        const handlerSet = this.listeners.get(eventType)
        handlerSet.add(handler);        

    }

    dispatchEvent(eventType,eventData){
        const handlerSet = this.listeners.get(eventType);
        if(handlerSet==undefined){
            return;
        }
        
        handlerSet.forEach(handler=>{
            handler(eventData);
        });
    }



}