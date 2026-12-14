import{Document} from './Document.js'
export class ImageDocument extends Document{
    constructor(name,imageData){
        super(name,'image');
        this.imageData=imageData;

    }

}