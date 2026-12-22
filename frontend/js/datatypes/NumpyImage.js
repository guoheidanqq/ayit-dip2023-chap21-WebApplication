

export  class NumpyImage {


    constructor(numpyData,shape,dtype,layout) {
        this.numpyData = numpyData;
        this.shape = shape;
        this.dtype = dtype;
        this.layout = layout;        

    }


     // NumpyImage -> ImageData
     toImageData() {

        const [height, width, channels] = this.shape;
    
        // 创建 RGBA 四通道数组
        const rgbaData = new Uint8ClampedArray(
            height * width * 4
        );
    
        let minValue = 0;
        let maxValue = 255;
    
        // float32 类型：计算最小值和最大值
        if (this.dtype === "float32") {
    
            minValue = Infinity;
            maxValue = -Infinity;
    
            for (let i = 0; i < this.numpyData.length; i++) {
                minValue = Math.min(minValue, this.numpyData[i]);
                maxValue = Math.max(maxValue, this.numpyData[i]);
            }
        }
    
        // 计算归一化系数
        const range = maxValue - minValue;
    
        // RGB -> RGBA
        for (let i = 0, j = 0; i < this.numpyData.length; i += channels) {
    
            for (let c = 0; c < 3; c++) {
    
                let value = this.numpyData[i + c];
    
                // float32 映射到 0~255
                if (this.dtype === "float32") {
    
                    if (range === 0) {
                        value = 0;
                    } else {
                        value = (value - minValue) / range * 255;
                    }
                }
    
                rgbaData[j++] = value;
            }
    
            // Alpha 通道
            rgbaData[j++] = 255;
        }
    
        return new ImageData(rgbaData, width, height);
    }

    static fromImageData(imageData) {
        const shape = [imageData.height, imageData.width,3];
        const [height,width,channels] =shape;
        const dtype = 'uint8';
        const layout = 'HWC';
        // 创建 RGB 三通道数组
        const rgbData = new Uint8Array(width * height * channels);

        // RGBA -> RGB
        const data = imageData.data;
        for (let i = 0, j = 0; i < data.length; i += 4) {
            rgbData[j++] = data[i];       // R
            rgbData[j++] = data[i + 1];   // G
            rgbData[j++] = data[i + 2];   // B
            // 跳过 data[i + 3]，即 Alpha
        }
        const numpyData = new NumpyImage(rgbData, shape, dtype, layout);
        return numpyData
    }


    static async fromResponse(response) {

        // 1. 获取图像元信息
        const imageInfos = JSON.parse(
            response.headers.get("ResponseImageInfos")
        );
    
        const {
            width,
            height,
            channels,
            dtype,
            layout
        } = imageInfos;
    
        // 2. 构造 shape
        const shape = [height, width, channels];
    
        // 3. 获取二进制数据
        const buffer = await response.arrayBuffer();
    
        // 4. 根据 dtype 创建对应的 TypedArray
        let numpyData;
    
        switch (dtype) {
    
            case "uint8":
                numpyData = new Uint8Array(buffer);
                break;
    
            case "float32":
                numpyData = new Float32Array(buffer);
                break;  
            default:
                throw new Error(`Unsupported dtype: ${dtype}`);
        }
    
        // 5. 创建 NumpyImage
        return new NumpyImage(
            numpyData,
            shape,
            dtype,
            layout
        );
    }
    


}