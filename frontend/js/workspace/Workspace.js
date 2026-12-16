import { ImageDocument } from "../documents/ImageDocument";
import { Document } from "../documents/Document";
import { ImageDocumentRender } from "../renderers/ImageDocumentRender";
export class Workspace {
    constructor(){

        this.activateDocument = null;

        
    }

    openDocument(document){
        this.activateDocument = document;
        console.log("open document");
        console.log(this.activateDocument.name,this.activateDocument);
    }
}