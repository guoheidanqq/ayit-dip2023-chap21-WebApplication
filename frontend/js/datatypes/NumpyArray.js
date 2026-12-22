export class NumpyArray{

    constructor(numpyData,shape,dtype,layout){

        this.data = numpyData;
        this.shape = shape;
        this.dtype = dtype;
        this.layout = layout;
    }

}