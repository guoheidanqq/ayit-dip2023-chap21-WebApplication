

export  class GrayPage{

    constructor(options){
        this.originalCanvas = options.originalCanvas;
        this.processedCanvas = options.processedCanvas;
        this.ctxOriginal = this.originalCanvas.getContext('2d');
        this.ctxProcessed = this.processedCanvas.getContext('2d');
        this.selectedImageFile = null;
        this.uploadedFileNameInServer = null;

        
    }
    loadJS(mainContent){
       console.log(" gray page js loaded");

      //const selectImageButton = document.getElementById("selectImageButton");
       const uploadButton = document.getElementById("uploadButton");

       const color2grayButton = document.getElementById("color2grayButton");       

       const selectImageButton =
       mainContent.querySelector("#selectImageButton");




       selectImageButton.addEventListener("change", (event) => {
        console.log("change event triggered");
        const file = event.target.files[0];
        this.selectedImageFile = file;
        alert(file.name)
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

    }
       
    }
