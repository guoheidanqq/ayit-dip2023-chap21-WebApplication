import { ImageDocument } from "../documents/ImageDocument.js"; 
import { ImageDocumentRender } from "../renderers/ImageDocumentRender.js"; 
import { HistPanel } from "../panels/HistPanel.js";
import { StatsPanel } from "../panels/StatsPanel.js";
import { ThumbnailPanel } from "../panels/ThumbnailPanel.js";
import { Events } from "../core/Events.js";
import { MenuEvents } from "../core/MenuEvents.js";
import { NumpyArray } from "../datatypes/NumpyArray.js";


console.log("GRAY PAGE VERSION 20261216 TEST 02");
export  class GrayPage{

    constructor(options){
        this.workSpace = options.workSpace;
        this.eventBus = options.eventBus;


        this.originalCanvas = options.originalCanvas;
        this.processedCanvas = options.processedCanvas;
        this.ctxOriginal = this.originalCanvas.getContext('2d');
        this.ctxProcessed = this.processedCanvas.getContext('2d');
        
        this.imageProcessor = options.imageProcessor;

        this.selectedImageFile = null;
        this.uploadedFileNameInServer = null;
       
        this.originalRenderer = new ImageDocumentRender(this.originalCanvas); 
        this.processedRenderer = new ImageDocumentRender(this.processedCanvas); 
        this.thumbnailPanel = new ThumbnailPanel({eventBus:this.eventBus,workSpace:this.workSpace,imageProcessor:this.imageProcessor});
        this.histPanel = new HistPanel({eventBus:this.eventBus,workSpace:this.workSpace,imageProcessor:this.imageProcessor});
        this.statsPanel = new StatsPanel({eventBus:this.eventBus,workSpace:this.workSpace,imageProcessor:this.imageProcessor});
        this.bindMenuEvents();

        
    }


    async handleNoise() {
        console.log("Noise menu selected");
        const numpyArray = this.workSpace.activeDocument.numpyArray; // 获取当前活动文档的图像数据
        const operationName = "noise";
        const operationParams = {};
        const response = await this.imageProcessor.processNumpyArray(numpyArray,operationName,operationParams);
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
        this.workSpace.activeDocument.numpyArray = resultArray;
        this.workSpace.openDocument(this.workSpace.activeDocument);

        // 10. 重新渲染图像
        this.processedRenderer.render(this.workSpace.activeDocument);
    }
    
   async handleBinary() {
        console.log("Binary menu selected");
        const imageData = this.workSpace.activeDocument.imageData; // 获取当前活动文档的图像数据
        const operationName = "binary";
        const operationParams = {"threshold":160};
        const response = await this.imageProcessor.process(imageData,operationName,operationParams);
        // 5. 获取图像元信息
        const imageInfos = JSON.parse(
            response.headers.get("ResponseImageInfos")
        );
        

        // 6. 获取二进制图像数据
        const buffer = await response.arrayBuffer();

        // 7. 转换成前端 ImageData
        const resultData = new Uint8ClampedArray(buffer);


        
        const grayData = resultData;
        const rgbaData = new Uint8ClampedArray(
            imageInfos.width * imageInfos.height * 4
        );

        for (let i = 0; i < grayData.length; i++) {
            const index = i * 4;

            rgbaData[index] = grayData[i];
            rgbaData[index + 1] = grayData[i];
            rgbaData[index + 2] = grayData[i];
            rgbaData[index + 3] = 255;
        }



        const resultImageData = new ImageData(
            rgbaData,
            imageInfos.width,
            imageInfos.height
        );

        // 8. 更新当前活动文档
        this.workSpace.activeDocument.imageData = resultImageData;

        // 9. 重新打开当前文档
        this.workSpace.openDocument(this.workSpace.activeDocument);

        // 10. 重新渲染图像
        this.processedRenderer.render(this.workSpace.activeDocument);

    }
    
    handleMath() {
        console.log("Math menu selected");
    }
    
    handleFFT() {
        console.log("FFT menu selected");
    }
    bindMenuEvents(){
        this.eventBus.addEventListener(Events.MENU_EVENTS.ITEM_CLICK, (event) => {
            console.log("gray page menu item clicked" +" " + event);
            switch(event){
                case "binary":
                    this.handleBinary();
                    break;
                
                case "noise":
                    this.handleNoise();
                    break;
                
                case "fft":
                    this.handleFFT();
                    break;
                

                default:
                    console.log("not support yet" +" " + event);
                    break;


            }
    
           });
    }
    loadJS(mainContent){
       console.log(" gray page js loaded");
       

       const selectImageButton = document.getElementById("selectImageButton");
       const uploadButton = document.getElementById("uploadButton");

       const color2grayButton = document.getElementById("color2grayButton");   
       const gaussianBlurButton = document.getElementById("gaussianBlurButton");    

       

       //const selectImageButton = mainContent.querySelector("#selectImageButton");
       gaussianBlurButton.addEventListener("click", async (event) => {
        try {
            console.log("gaussianBlurButton clicked");
            // 1. 获取当前活动文档
            const activeDocument = this.workSpace.activeDocument;
    
            if (activeDocument == null) {
                alert("Please select an image first");
                return;
            }
    
            // 2. 获取当前文档的 ImageData
            const imageData = activeDocument.imageData;
    
            // 3. 构建高斯模糊参数
            const operationParams = {
                kernel_size: 11,
                sigma: 6
            };
    
            // 4. 发送请求，获取后台 Response
            const response = await this.imageProcessor.process(
                imageData,
                "gaussian_blur",
                operationParams
            );
    
            // 5. 获取图像元信息
            const imageInfos = JSON.parse(
                response.headers.get("ResponseImageInfos")
            );
    
            // 6. 获取二进制图像数据
            const buffer = await response.arrayBuffer();
    
            // 7. 转换成前端 ImageData
            const resultData = new Uint8ClampedArray(buffer);
    
            const resultImageData = new ImageData(
                resultData,
                imageInfos.width,
                imageInfos.height
            );
    
            // 8. 更新当前活动文档
            activeDocument.imageData = resultImageData;
    
            // 9. 重新打开当前文档
            this.workSpace.openDocument(activeDocument);
    
            // 10. 重新渲染图像
            this.processedRenderer.render(activeDocument);
    
        } catch (error) {
    
            console.error("Gaussian Blur error:", error);
    
            alert("Gaussian Blur error: " + error.message);
    
        }
        


       });

       uploadButton.addEventListener("click", async (event) => {
        console.log(event.target)
        if(this.selectedImageFile==null){
            alert("Please select an image first")
            return;

        }

        const formData = new FormData();
        formData.append("file", this.selectedImageFile);

        try{
            //apiName = "https://aistudio.baidu.com/bj-cpu-01/user/2563417/10923011/api_serving/8000/api/image/upload"
            const response = await fetch("./api/image/upload",{method:"POST",body:formData});
            const data = await response.json();
            this.uploadedFileNameInServer = data.filename;
            if (response.ok == false) {
                throw new Error(data.message);
            }

            alert("file uploaded successfully")



        }
        catch(error){
            console.error("Upload error:", error);
            alert("Error uploading image: " + error.message);
        }



    });



    color2grayButton.addEventListener("click", async (event) => {
        if(this.uploadedFileNameInServer==null){
            alert("Please upload an image first")
            return;
        }

        const response = await fetch("./api/image/color2gray",{
            method:"POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({fileName:this.uploadedFileNameInServer})
        });
        if(response.ok == true){
            alert(this.uploadedFileNameInServer + " file name in server ");
        }
        if(response.ok == false){
            alert("Error color2gray processing image " );
        }
        const blob = await response.blob();
        const imageUrl = URL.createObjectURL(blob);
        const image = new Image();
        this.ctxProcessed.clearRect(0, 0, this.processedCanvas.width, this.processedCanvas.height);
        image.onload = ()=>{
            
            const processedImageDocument = ImageDocument.fromHTMLImage(image);
            this.workSpace.openDocument(processedImageDocument);
            this.processedRenderer.render(processedImageDocument);   
        };
        image.src = imageUrl;



    });    

       selectImageButton.addEventListener("change", async (event) => {
        console.log("A: Change event triggered");
        console.log("change event triggered");
        const file = event.target.files[0];
        this.selectedImageFile = file;
        console.log("2. Selected file:", file);
        const imageDocument = await ImageDocument.fromFileName(this.selectedImageFile);
        this.workSpace.openDocument(imageDocument);
        console.log("hello workspace");
            // 检查创建结果
        console.log("ImageDocument:", imageDocument);

        console.log(
            "Is ImageDocument:",
            imageDocument instanceof ImageDocument
        );

        console.log("Name:", imageDocument.name);
        console.log("Type:", imageDocument.type);

        console.log("Image width:", imageDocument.imageData.width);
        console.log("Image height:", imageDocument.imageData.height);

        console.log("Image data:", imageDocument.imageData);
        this.originalRenderer.render(imageDocument);

    } 
    
    );
    

    this.showCurrentDocument();

    }

    showCurrentDocument(){
        const activeDocument = this.workSpace.activeDocument;
        if(activeDocument == null){
            return;
        }
        this.originalRenderer.render(activeDocument);
        this.thumbnailPanel.renderer.render(activeDocument);
    }

}
       

