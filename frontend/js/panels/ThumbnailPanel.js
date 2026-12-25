import {Events} from '../core/Events.js';
import { EventBus } from '../core/EventBus.js';
import { ImageDocumentRender } from '../renderers/ImageDocumentRender.js';

export class ThumbnailPanel{


    constructor(options){
        this.eventBus = options.eventBus;
        this.workSpace = options.workSpace;
        this.imageProcessor = options.imageProcessor;
        this.subscribeEvents(); 
        this.thumbnailCanvas = document.getElementById("thumbnailCanvas");
        console.log(this.thumbnailCanvas);
        this.thumbnailCtx = this.thumbnailCanvas.getContext("2d"); 
        this.renderer = new ImageDocumentRender(this.thumbnailCanvas);
        this.syncState();
        
    }

    subscribeEvents(){
        this.eventBus.addEventListener(Events.FILE_OPEN,this.handler.bind(this));

    }

    handler(eventData){
        this.imageDocument = eventData.imageDocument;
        console.log("Info Panel handler is working ");
        console.log(this.imageDocument);
        this.numpyArray = this.imageDocument.numpyArray;
        console.log(this.numpyArray.shape);
        console.log(this.numpyArray.dtype);
        this.renderer.render(this.imageDocument);
    }

    syncState(){
        this.renderer.render(this.workSpace.activeDocument);

    }



}