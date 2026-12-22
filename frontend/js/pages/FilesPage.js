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
        this.bindEvents();
    }

    bindEvents(){
        this.openLocalButton.addEventListener("click", () => {
            this.localFileInput.click();
        });

        this.openSamplesButton.addEventListener("click", async () => {
            this.sampleGallery.classList.toggle("hidden");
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
                image.alt = file.name;

                    // 创建图片容器
                const item = document.createElement("div");
                item.className = "sample-item";

                // 添加 CSS 类
                image.className = "sample-thumbnail";
                item.appendChild(image);
                            // 显示文件名
                const name = document.createElement("span");
                name.textContent = file.name;

                item.appendChild(name);

                // 将整个图片项目放入页面
                this.sampleImageList.appendChild(item);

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