import { ImageDocument } from "../documents/ImageDocument.js"; 
console.log("GRAY PAGE VERSION 20261216 TEST 02");
export  class GrayPage{

    constructor(options){
        this.originalCanvas = options.originalCanvas;
        this.processedCanvas = options.processedCanvas;
        this.ctxOriginal = this.originalCanvas.getContext('2d');
        this.ctxProcessed = this.processedCanvas.getContext('2d');
        this.workSpace = options.workSpace;
        this.selectedImageFile = null;
        this.uploadedFileNameInServer = null;

        
    }
    loadJS(mainContent){
       console.log(" gray page js loaded");

       const selectImageButton = document.getElementById("selectImageButton");
       const uploadButton = document.getElementById("uploadButton");

       const color2grayButton = document.getElementById("color2grayButton");       

       //const selectImageButton = mainContent.querySelector("#selectImageButton");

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
            
            const scale = Math.min(this.processedCanvas.width / image.width, this.processedCanvas.height / image.height)
            const height = image.height * scale;
            const width = image.width * scale;
            const centerX = (this.processedCanvas.width - width) / 2;
            const centerY = (this.processedCanvas.height - height) / 2;

            
            this.ctxProcessed.drawImage(image, centerX, centerY,width,height);
            // URL.revokeObjectURL(imageUrl);
            
        };
        image.src = imageUrl;


    });    

       selectImageButton.addEventListener("change", async (event) => {
        console.log("A: Change event triggered");

        const file = event.target.files[0];
    
        console.log("B: Selected file:", file);


        /*console.log("change event triggered");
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


        //alert(file.name)
        const previewImage = new Image();
        previewImage.onload = () => {
        // 计算缩放比例
        const scale = Math.min(
            this.originalCanvas.width / previewImage.width,
            this.originalCanvas.height / previewImage.height
        );

        // 计算缩放后的尺寸
        const width = previewImage.width * scale;
        const height = previewImage.height * scale;

        // 居中显示
        const x = (this.originalCanvas.width - width) / 2;
        const y = (this.originalCanvas.height - height) / 2;

        // 绘制图片
        this.ctxOriginal.clearRect(0, 0, this.originalCanvas.width, this.originalCanvas.height);

        this.ctxOriginal.drawImage(
            previewImage,
            x,
            y,
            width,
            height
        );
        }
        previewImage.src = URL.createObjectURL(file);
        previewImage.onerror = (error) => {
            console.error("Image loading failed:", error);
        };

    });
    */

    }

}
       

