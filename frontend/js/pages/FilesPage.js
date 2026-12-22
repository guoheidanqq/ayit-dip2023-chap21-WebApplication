import {ImageDocument} from "../documents/ImageDocument.js";



export class FilesPage{
    constructor(options){
        this.workSpace = options.workSpace;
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
        this.localImageList = mainContent.querySelector("#localImageList");

        this.bindEvents();
    }

    bindEvents(){
        this.openLocalButton.addEventListener("click", () => {
            this.localFileInput.click();
        });
        this.localFileInput.addEventListener("change", async () => {
            const file = this.localFileInput.files[0];
            console.log(file);
            
            const imageItem = document.createElement("div");
            imageItem.className = "sample-image-item";
            const image = document.createElement("img");
            image.src = URL.createObjectURL(file);
            const nameSpan = document.createElement("span");
            nameSpan.textContent = file.name;
            imageItem.appendChild(image);
            imageItem.appendChild(nameSpan);
            this.localImageList.innerHTML = "";
            this.localImageList.appendChild(imageItem);

            image.addEventListener("click",async ()=>{
                const imageDocument = await ImageDocument.fromFileName(file);
                this.workSpace.openDocument(imageDocument);
                console.log(imageDocument);
            });

        });

        this.openSamplesButton.addEventListener("click", async () => {
            this.sampleGallery.hidden = false;
            const response = await fetch("./api/examplesImages")
            if (response.ok==false){
                throw new Error("Could not load sample images");
            }
            const filesObj = await response.json();
            console.log(filesObj);
            this.sampleImageList.innerHTML = "";
            for(let i = 0; i < filesObj.files.length; i++){

                const file = filesObj.files[i];
                const image = document.createElement("img");
                image.src = file.url;               

                    // 创建图片容器
                const item = document.createElement("div");
                item.className = "sample-image-item";

                // 添加 CSS 类
                image.className = "sample-thumbnail";
                item.appendChild(image);
                            // 显示文件名
                const name = document.createElement("span");
                name.textContent = file.name;

                item.appendChild(name);

                // 将整个图片项目放入页面
                this.sampleImageList.appendChild(item);

                image.addEventListener("click",async ()=>{
                    const imageDocument = await ImageDocument.fromUrl(image.url);
                    this.workSpace.openDocument(imageDocument);
                    console.log(imageDocument);
                });

            }

    });

        this.sampleImageList.addEventListener("click", (event) => {
            const imageName = event.target.getAttribute("data-image");
            if(imageName){
                this.workSpace.loadSampleImage(imageName);
            }
        });
    }


}