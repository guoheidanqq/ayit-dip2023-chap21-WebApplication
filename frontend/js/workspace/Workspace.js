import { ImageDocument } from "../documents/ImageDocument";
import { Document } from "../documents/Document";
import { ImageDocumentRender } from "../renderers/ImageDocumentRender";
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