import { ImageServiceClient } from "../servces/ImageServiceClient.js";

export  class ImageProcessor{

    constructor(imageServiceClient){
        this.imageServiceClient = imageServiceClient;

    }

    async process(imageData,operationName,operationParams ={}){
        const response = this.imageServiceClient.getResponse(imageData,operationName,operationParams);
        return response;
    }

}