

export  class GrayPage{

    constructor(options){
        this.originalCanvas = options.originalCanvas;
        this.processedCanvas = options.processedCanvas;
        this.ctxOriginal = this.originalCanvas.getContext('2d');
        this.ctrxProcessed = this.processedCanvas.getContext('2d');
        const selectedImageFile = null;
        const uploadedFileNameInServer = null;

        
    }
    loadJS(mainContent){
       console.log(" gray page js loaded");
       const selectImageButton = document.getElementById("selectImageButton");
       const uploadButton = document.getElementById("uploadButton");

       const color2grayButton = document.getElementById("color2grayButton");
       
       selectImageButton.addEventListener("change", (event) => {
        const file = event.target.files[0];
        selectedImageFile = file;
        //alert(file.name)
        const previewImage = new Image();selectImageButton.addEventListener("change", (event) => {
            const file = event.target.files[0];
            selectedImageFile = file;
            //alert(file.name)
            const previewImage = new Image();
            previewImage.onload = () => {
            // 计算缩放比例
            const scale = Math.min(
                originalCanvas.width / previewImage.width,
                originalCanvas.height / previewImage.height
            );

            // 计算缩放后的尺寸
            const width = previewImage.width * scale;
            const height = previewImage.height * scale;

            // 居中显示
            const x = (originalCanvas.width - width) / 2;
            const y = (originalCanvas.height - height) / 2;

            // 绘制图片
            ctxOriginal.clearRect(0, 0, originalCanvas.width, originalCanvas.height);

            ctxOriginal.drawImage(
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
        previewImage.onload = () => {
        // 计算缩放比例
        const scale = Math.min(
            originalCanvas.width / previewImage.width,
            originalCanvas.height / previewImage.height
        );

        // 计算缩放后的尺寸
        const width = previewImage.width * scale;
        const height = previewImage.height * scale;

        // 居中显示
        const x = (originalCanvas.width - width) / 2;
        const y = (originalCanvas.height - height) / 2;

        // 绘制图片
        ctxOriginal.clearRect(0, 0, originalCanvas.width, originalCanvas.height);

        ctxOriginal.drawImage(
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
}