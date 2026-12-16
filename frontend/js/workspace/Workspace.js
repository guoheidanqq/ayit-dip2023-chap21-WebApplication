import { ImageDocument } from "../documents/ImageDocument.js";
import { Document } from "../documents/Document.js";
import { ImageDocumentRender } from "../renderers/ImageDocumentRender.js";
export class Workspace {
    constructor(){

        this.activeDocument = null;

        
    }

    openDocument(document){
        this.activeDocument = document;
        console.log("open document");
        console.log(this.activeDocument.name,this.activeDocument);
    }
}