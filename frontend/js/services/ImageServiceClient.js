

export class ImageServiceClient {

    constructor(baseUrl="./api/image/process") {
        this.baseUrl = baseUrl;

    }


    async getResponse(imageData,operationName,operationParams ={}){
        
        const  imageInfos=  {
            "width": imageData.width,
            "height": imageData.height,
            "channels": 4,
            "dtype": "uint8",
            "layout": "HWC"
        };

        const params = {
            "imageInfos": imageInfos,
            "operationName": operationName,
            "operationParams": operationParams
        }

        const formData = new FormData();
        formData.append("params", JSON.stringify(params));
        const imageBlob = new Blob([imageData.data]);
        formData.append("imageData",imageBlob);

                // 4. 发送 HTTP 请求
        const response = await fetch(
            this.baseUrl,
            {
                method: "POST",
                body: formData
            }
        );

        if (response.ok==false){
            throw new Error("Error processing image");
        }

        return response

        
    }



}