import { ImageServiceClient } from "../services/ImageServiceClient.js";
import  { NumpyArray } from "../datatypes/NumpyArray.js";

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
       
        const imageInfos = JSON.parse(
            response.headers.get("ResponseImageInfos")
        );
        const buffer = await response.arrayBuffer();
        // 3. 根据 dtype 重建 TypedArray
        let numpyData;

        if (imageInfos.dtype === "uint8") {
            numpyData = new Uint8Array(buffer);
        } else if (imageInfos.dtype === "float32") {
            numpyData = new Float32Array(buffer);
        } else {
            throw new Error(`Unsupported dtype: ${imageInfos.dtype}`);
        }

        // 4. 重建 NumpyArray
        const resultArray = new NumpyArray(
            numpyData,
            imageInfos.shape,
            imageInfos.dtype,
            imageInfos.layout
        );
        
        return resultArray;
    }


    async getHistogramDict(imageData,operationName = "histogram",operationParams={}){
        const response = await this.imageServiceClient.getResponse(imageData,operationName,operationParams);
        const histogram = await response.json();
        return histogram;
    }

}