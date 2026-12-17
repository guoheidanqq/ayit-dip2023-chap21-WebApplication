import{Document} from './Document.js'
export class ImageDocument extends Document{
    constructor(name,imageData){
        super(name,'image');
        this.imageData=imageData;

    }

    static async fromFileName(fileName){
         console.log("image document from file name");
          // 1. 读取并解码图片
          const bitmap = await createImageBitmap(fileName);

          // 2. 创建临时 Canvas
          const canvas = document.createElement('canvas');
  
          canvas.width = bitmap.width;
          canvas.height = bitmap.height;
  
          // 3. 绘制图片
          const ctx = canvas.getContext('2d');
          ctx.drawImage(bitmap, 0, 0);
  
          // 4. 获取像素数据
          const imageData = ctx.getImageData(
              0,
              0,
              bitmap.width,
              bitmap.height
          );
  
          // 5. 创建 ImageDocument
          return new ImageDocument(fileName.name, imageData);

    }
    static fromHTMLImage(image) {

        const canvas = document.createElement("canvas");

        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;

        const ctx = canvas.getContext("2d");

        ctx.drawImage(image, 0, 0);

        const imageData = ctx.getImageData(
            0, 0,
            canvas.width,
            canvas.height
        );

        return new ImageDocument("Untitled", imageData);
    }



}