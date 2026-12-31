export class ImageDocumentRender{

    constructor(canvas){
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');


    }
    render(imageDocument){
        
        if(imageDocument == null)
            return;

       // 1. 获取 ImageDocument 中的原始图像数据
       const imageData = imageDocument.imageData;

       const { width, height, data } = imageData;
       console.log("imagedocument rendering begin");
     

       console.log("Width:", width);
       console.log("Height:", height);
       console.log("Data length:", data.length);
       console.log("Expected RGB:", width * height * 3);
       console.log("Expected RGBA:", width * height * 4);
       console.log("First 12 values:", Array.from(data.slice(0, 12)));
 // 创建临时 Canvas
        const tempCanvas = document.createElement("canvas");
        tempCanvas.width = imageData.width;
        tempCanvas.height = imageData.height;

        const tempCtx = tempCanvas.getContext("2d");

        // 绘制原始 ImageData
        tempCtx.putImageData(imageData, 0, 0);

        // 计算缩放比例，保持宽高比
        const scale = Math.min(
            this.canvas.width / imageData.width,
            this.canvas.height / imageData.height
        );

        const newWidth = imageData.width * scale;
        const newHeight = imageData.height * scale;

        // 计算居中位置
        const x = (this.canvas.width - newWidth) / 2;
        const y = (this.canvas.height - newHeight) / 2;



        // 清空并绘制
        this.ctx.clearRect(
            0, 0,
            this.canvas.width,
            this.canvas.height
        );

        this.ctx.drawImage(
            tempCanvas,
            x, y,
            newWidth, newHeight
        );  
        


      

    }

}