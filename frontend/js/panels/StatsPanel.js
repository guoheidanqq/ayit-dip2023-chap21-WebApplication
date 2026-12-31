import {Events} from '../core/Events.js';
import { EventBus } from '../core/EventBus.js';

export class StatsPanel {


    constructor(options){
        this.eventBus = options.eventBus;
        this.workSpace = options.workSpace;
        this.imageProcessor = options.imageProcessor;
        this.imageWidthSpan = document.getElementById("imageWidth");
        this.imageHeightSpan = document.getElementById("imageHeight");
        this.imageMinSpan = document.getElementById("imageMin");
        this.imageMaxSpan = document.getElementById("imageMax");

        
        this.subscribeEvents(); 
        
        
    }

    subscribeEvents(){
        this.eventBus.addEventListener(Events.FILE_OPEN,this.handler.bind(this));

    }

    async handler(eventData){
        this.imageDocument = eventData.imageDocument;
        console.log("StatsPanel handler is working ");
        console.log(this.imageDocument);
        this.render(this.imageDocument);



    }

    render(imageDocument){

        const imageData = imageDocument.imageData;
        const imageWidth = imageData.width;
        const imageHeight = imageData.height;
        const imageMax =    imageDocument.numpyArray.max();
        const imageMin = imageDocument.numpyArray.min();
        this.imageWidthSpan.textContent = imageWidth;
        this.imageHeightSpan.textContent = imageHeight;
        this.imageMaxSpan.textContent = imageMax;
        this.imageMinSpan.textContent = imageMin;
        console.log("stats rendering");
        console.log("imageWidthSpan:", this.imageWidthSpan);
        console.log("imageHeightSpan:", this.imageHeightSpan);
        console.log("imageMaxSpan:", this.imageMaxSpan);
        console.log("imageMinSpan:", this.imageMinSpan);
       

    }




}