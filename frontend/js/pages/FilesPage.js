export class FilesPage{
    constructor(options){
        this.workspace = options.workspace;
        this.imageServiceClient = options.imageServiceClient;
        this.imageProcessor = options.imageProcessor;

    }



    loadJS(mainContent) {

        this.openLocalButton =
            mainContent.querySelector("#openLocalButton");

        this.localFileInput =
            mainContent.querySelector("#localFileInput");

        this.openSamplesButton =
            mainContent.querySelector("#openSamplesButton");

        this.sampleGallery =
            mainContent.querySelector("#sampleGallery");

        this.sampleImageList =
            mainContent.querySelector("#sampleImageList");
        this.bindEvents();
    }

    bindEvents(){
        this.openLocalButton.addEventListener("click", () => {
            this.localFileInput.click();
        });

        this.openSamplesButton.addEventListener("click", () => {
            this.sampleGallery.classList.toggle("hidden");
        });

        this.sampleImageList.addEventListener("click", (event) => {
            const imageName = event.target.getAttribute("data-image");
            if(imageName){
                this.workspace.loadSampleImage(imageName);
            }
        });
    }


}