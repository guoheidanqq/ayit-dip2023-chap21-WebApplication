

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
       
    }
}