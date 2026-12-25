import {Events} from '../core/Events.js';
import { EventBus } from '../core/EventBus.js';

export class HistPanel{

    constructor(options){
        this.eventBus = options.eventBus;
        this.subscribeEvents(); 
        
    }

    subscribeEvents(){
        this.eventBus.addEventListener(Events.FILE_OPEN,this.handler.bind(this));

    }

    handler(eventData){
        this.imageDocument = eventData.imageDocument;
        console.log("HistPanel handler is working ");
        console.log(this.imageDocument);



    }
}