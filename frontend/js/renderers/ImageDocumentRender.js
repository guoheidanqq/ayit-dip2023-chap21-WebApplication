export class ImageDocumentRender{

    constructor(canvas){
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');


    }
    render(imageDoucment){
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

    }

}