import { NumpyFactory } from '../datatypes/NumpyFactory.js';
import{Document} from './Document.js'
export class ImageDocument extends Document{
    constructor(name,imageData){
        super(name,'image');
        this.imageData=imageData;
        this.numpyArray = NumpyFactory.fromImageData(this.imageData);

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

    static async fromUrl(url) {

        // 1. 根据 URL 获取网络图片
        const response = await fetch(url);
    
        if (!response.ok) {
            throw new Error("Failed to load image");
        }
    
        // 2. 将响应转换为 Blob
        const blob = await response.blob();
    
        // 3. 解码图片
        const bitmap = await createImageBitmap(blob);
    
        // 4. 创建临时 Canvas
        const canvas = document.createElement("canvas");
    
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
    
        // 5. 绘制图片
        const ctx = canvas.getContext("2d");
        ctx.drawImage(bitmap, 0, 0);
    
        // 6. 获取像素数据
        const imageData = ctx.getImageData(
            0,
            0,
            bitmap.width,
            bitmap.height
        );
    
        // 7. 创建 ImageDocument
        return new ImageDocument(url, imageData);
    }



}