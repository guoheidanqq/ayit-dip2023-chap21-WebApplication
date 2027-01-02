import { GrayPage } from "./pages/GrayPage.js";
import { AudioPage } from "./pages/AudioPage.js";
import { PhysicsSimulationPage } from "./pages/PhysicsSimulationPage.js";
import { Workspace } from "./workspace/Workspace.js";
import { ImageServiceClient } from "./services/ImageServiceClient.js";
import { ImageProcessor } from "./processors/ImageProcessor.js";
import {FilesPage} from "./pages/FilesPage.js";
import { EventBus } from "./core/EventBus.js";
import { MenuBar } from "./components/MenuBar.js";
import { Events } from "./core/Events.js";
import { MenuEvents } from "./core/MenuEvents.js";
import { PageDomManager } from "./core/PageManager.js";

export  function  createApplication(){


    const mainContent = document.getElementById("mainContent");
    
    const navLinks = document.querySelectorAll("[data-page]");
    
    const imageServiceClient = new ImageServiceClient();
    const imageProcessor = new ImageProcessor(imageServiceClient);
    const eventBus = new EventBus();
    const workSpace  = new Workspace({eventBus});
    const menuBarDiv = document.getElementById("menuBar");
    const menuBar =  new MenuBar({menuBarDiv,eventBus});
    const pageDomManager = new PageDomManager();
    let grayPage = null;
    let grayPageDom = null; 
    let filesPage = null;
    let filesPageDom = null;
    
    let homePage = null;
    let homePageDom = null;


    const app = {
        workSpace: workSpace,
        eventBus: eventBus,
        async start(){
            console.log('Starting application...');
            await menuBar.init();
            this.bindGlobalMenuEvents();
            this.bindWorkSpaceEvents();
            this.registerNavLinks();

            await this.showHomePage();
        },

        async bindWorkSpaceEvents(){

            this.eventBus.addEventListener(Events.FILE_OPEN,async (imageDocument)=>{
                await this.showGrayPage();

            });
        },

        async bindGlobalMenuEvents(){
            this.eventBus.addEventListener(Events.MENU_EVENTS.ITEM_CLICK,async (menuName)=>{
                console.log("Menu item clicked in app: " + menuName);
                switch(menuName){
                    case "open":
                    case "open_samples":
                        await this.showFilesPage();
                        break;
                    default:                        
                        break;

                }


            });
        },


        
        async showHomePage(){
            if(homePageDom==null){
                homePageDom =document.createElement("div");
                homePageDom.id = "homePage";
                homePageDom.innerHTML = `
                <h1>Hello, DIPWeb!</h1>
                <p>数字图像处理教学平台</p>
            `;

                mainContent.appendChild(homePageDom);
                pageDomManager.addPageDom(homePageDom.id,homePageDom);
            }
            pageDomManager.showPageDom(homePageDom.id);

        }
        ,

        async showPhysicsSimulation(){
            mainContent.innerHTML = ` `;
            //canvasArea.hidden = true;
            const response = await fetch("./api/physicsSimulation", 
                    { method: "GET",
                        cache: "no-store"});
            const html = await response.text();      
            mainContent.innerHTML = mainContent.innerHTML +  html;
            console.log("Physics Simulation loaded");

            const physicsSimulationPage = new PhysicsSimulationPage({workSpace});   
            physicsSimulationPage.loadJS(mainContent);


        },
        async showAudioPage(){
            mainContent.innerHTML = `
            <h1>Audio Processing</h1>
            <p>音频处理页面</p>
        `;
        //canvasArea.hidden = true;
        const response = await fetch("./api/audio", 
                  { method: "GET",
                    cache: "no-store"});
        const html = await response.text();      
        mainContent.innerHTML = mainContent.innerHTML +  html;
        const audioPage = new AudioPage({workSpace});   
        audioPage.loadJS(mainContent);

        },
        async  showGrayPage(){
            if(grayPage==null){
                //mainContent.innerHTML = `  `;
                grayPageDom =document.createElement("div");
                grayPageDom.id = "grayPage";
                grayPageDom.innerHTML =  `  `;
                const response = await fetch("./api/gray", 
                        { method: "GET",
                            cache: "no-store"});
                const html = await response.text();
            // mainContent.innerHTML = mainContent.innerHTML +  html;
                //mainContent.insertAdjacentHTML("beforeend", html);
                grayPageDom.insertAdjacentHTML("beforeend",html);
                mainContent.appendChild(grayPageDom);
                const originalCanvas = document.getElementById("originalCanvas");
                const processedCanvas = document.getElementById("processedCanvas");
                const ctxOriginal = originalCanvas.getContext("2d");
                const ctxProcessed = processedCanvas.getContext("2d");
                const canvasArea = document.getElementById("canvasArea");
                canvasArea.hidden = false;

                //initGrayPage();
                grayPage = new GrayPage({workSpace,eventBus,imageProcessor,originalCanvas,processedCanvas});
                grayPage.loadJS(mainContent);
                pageDomManager.addPageDom(grayPageDom.id,grayPageDom);

            }
            pageDomManager.showPageDom(grayPageDom.id);
       
        }
        ,
        async showFilesPage(){
            if(filesPage==null){
                filesPageDom = document.createElement("div");
                filesPageDom.id = "filesPage";
                filesPageDom.innerHTML = `
                                <h1>Files</h1>
                                <p>文件处理</p>
                                `;

                    //canvasArea.hidden = true;
                const response = await fetch("./api/files", 
                                { method: "GET",
                                cache: "no-store"});
                const html = await response.text(); 
                filesPageDom.innerHTML = filesPageDom.innerHTML +  html;
                mainContent.appendChild(filesPageDom);
                filesPage =new FilesPage({workSpace,imageServiceClient,imageProcessor});
                filesPage.loadJS(mainContent);
                pageDomManager.addPageDom(filesPageDom.id,filesPageDom);

                }
                pageDomManager.showPageDom(filesPageDom.id);


       
       
        }
        ,
        registerNavLinks: function(){

            navLinks.forEach(link => {

                link.addEventListener("click", async event => {
    
                    event.preventDefault();
    
                    const page = link.dataset.page;
    
                    if (page === "home") {
    
                        this.showHomePage();
    
                    }
    
                    else if (page === "gray") {
    
                        await this.showGrayPage();
    
                    }
    
                    else if (page === "audio") {
    
                        await this.showAudioPage();
    
                    }
                    else if (page === "files") {
                        await this.showFilesPage();


                    }
                    else if (page === "physicsSimulation") {
                        await this.showPhysicsSimulation();
                    }
    
                });
    
            });    
        }

        
    }


    return app;
}

