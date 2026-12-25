import {Events} from '../core/Events.js';
import { EventBus } from '../core/EventBus.js';

export class HistPanel{

    constructor(options){
        this.eventBus = options.eventBus;
        this.workspace = options.workspace;
        this.imageProcessor = options.imageProcessor;
        this.subscribeEvents(); 
        
    }

    subscribeEvents(){
        this.eventBus.addEventListener(Events.FILE_OPEN,this.handler.bind(this));

    }

    handler(eventData){
        this.imageDocument = eventData.imageDocument;
        console.log("HistPanel handler is working ");
        console.log(this.imageDocument);
        const histDict = this.updateState(this.imageDocument);
        console.log(histDict);
    }

    updateState(imageDocument){
        const imageData = imageDocument.imageData;
        const operationName = "histogram"
        const operationParams= {};
        const response = this.imageProcessor.getHistogramResponse(imageData,operationName, operationParams);
        if(response.ok==false){
            throw new Error("Histogram operation failed");
        }
        const histDict = response.json();
        return histDict;
      



    }
}