import { ImageDocument } from "../documents/ImageDocument.js";
import { Document } from "../documents/Document.js";
import { ImageDocumentRender } from "../renderers/ImageDocumentRender.js";
import { Events } from "../core/Events.js";
export class Workspace {
    constructor(options){
        
        this.activeDocument = null;
        this.eventBus = options.eventBus;

        
    }

    openDocument(document){
        this.activeDocument = document;
        console.log("open document");
        console.log(this.activeDocument.name,this.activeDocument);
        this.eventBus.dispatchEvent(Events.FILE_OPEN,
            {imageDocument:this.activeDocument});
    }
}