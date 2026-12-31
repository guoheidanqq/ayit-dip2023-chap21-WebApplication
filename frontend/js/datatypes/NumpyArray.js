export class NumpyArray{

    constructor(numpyData,shape,dtype,layout){

        this.data = numpyData;
        this.shape = shape;
        this.dtype = dtype;
        this.layout = layout;
    }


    sliceLast(index) {

        const lastDimension = this.shape.length - 1;
        const lastSize = this.shape[lastDimension];
    
        if (index < 0 || index >= lastSize) {
            throw new Error("Invalid slice index.");
        }
    
        const stride = 1;
    
        const outerSize = this.data.length / lastSize;
    
        const result = new this.data.constructor(outerSize);
    
        for (let i = 0; i < outerSize; i++) {
            result[i] = this.data[i * lastSize + index];
        }
    
        const newShape = this.shape.slice(0, -1);
    
        return new NumpyArray(
            result,
            newShape,
            this.dtype
        );
    }



    min() {
        let minValue = Infinity;

        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i] < minValue) {
                minValue = this.data[i];
            }
        }

        return minValue;
    }

    max() {
        let maxValue = -Infinity;

        for (let i = 0; i < this.data.length; i++) {
            if (this.data[i] > maxValue) {
                maxValue = this.data[i];
            }
        }

        return maxValue;
    }

    

}