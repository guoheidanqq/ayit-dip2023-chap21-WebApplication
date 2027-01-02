import { ImageServiceClient } from "../services/ImageServiceClient.js";

export  class ImageProcessor{

    constructor(imageServiceClient){
        this.imageServiceClient = imageServiceClient;

    }

    async process(imageData,operationName,operationParams ={}){
        console.count("ImageProcessor.process");
        const response = await this.imageServiceClient.getResponse(imageData,operationName,operationParams);
        const imageInfo = JSON.parse(
            response.headers.get("ResponseImageInfos")
        );

        // 2. 提取二进制数据
        //const buffer = await response.arrayBuffer();
        
        console.log("Response:", response);
        
        return response;
    }



    async processNumpyArray(numpyArray,operationName,operationParams ={}){
        console.count("ImageProcessor.process");
        const response = await this.imageServiceClient.getResponseNumpyArray(numpyArray,operationName,operationParams);
        const imageInfo = JSON.parse(
            response.headers.get("ResponseImageInfos")
        );

        // 2. 提取二进制数据
        //const buffer = await response.arrayBuffer();
        
        console.log("Response:", response);
        
        return response;
    }


    async getHistogramDict(imageData,operationName = "histogram",operationParams={}){
        const response = await this.imageServiceClient.getResponse(imageData,operationName,operationParams);
        const histogram = await response.json();
        return histogram;
    }

}