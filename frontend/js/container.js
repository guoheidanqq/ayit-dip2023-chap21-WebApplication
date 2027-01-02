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

export  function  createApplication(){


    const mainContent = document.getElementById("mainContent");
    
    const navLinks = document.querySelectorAll("[data-page]");
    
    const imageServiceClient = new ImageServiceClient();
    const imageProcessor = new ImageProcessor(imageServiceClient);
    const eventBus = new EventBus();
    const workSpace  = new Workspace({eventBus});
    const menuBarDiv = document.getElementById("menuBar");
    const menuBar =  new MenuBar({menuBarDiv,eventBus});


    const app = {
        workSpace: workSpace,
        eventBus: eventBus,
        async start(){
            console.log('Starting application...');
            await menuBar.init();
            this.bindGlobalMenuEvents();
            this.registerNavLinks();
        },

        async bindGlobalMenuEvents(){

            this.eventBus.addEventListener(Events.MENU_EVENTS.ITEM_CLICK,(menuName)=>{
                console.log("Menu item clicked in app: " + menuName);
                switch(menuName){
                    case "open":
                    case "open_samples":
                        this.showFilesPage();
                        const filesPage =new FilesPage({workSpace,imageServiceClient,imageProcessor});
                        filesPage.loadJS(mainContent);
                        break;
                    default:                        
                        break;

                }


            });
        },


        
        async showHomePage(){
            mainContent.innerHTML = `
            <h1>Hello, DIPWeb!</h1>
            <p>数字图像处理教学平台</p>
        `;
        //canvasArea.hidden = false;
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
            mainContent.innerHTML = `  `;
        
        const response = await fetch("./api/gray", 
                  { method: "GET",
                    cache: "no-store"});
        const html = await response.text();
       // mainContent.innerHTML = mainContent.innerHTML +  html;
        mainContent.insertAdjacentHTML("beforeend", html);

        const originalCanvas = document.getElementById("originalCanvas");
        const processedCanvas = document.getElementById("processedCanvas");
        const ctxOriginal = originalCanvas.getContext("2d");
        const ctxProcessed = processedCanvas.getContext("2d");
        const canvasArea = document.getElementById("canvasArea");
        canvasArea.hidden = false;

        //initGrayPage();
        const grayPage = new GrayPage({workSpace,eventBus,imageProcessor,originalCanvas,processedCanvas});
        grayPage.loadJS(mainContent);
       
        }
        ,
        async showFilesPage(){
            mainContent.innerHTML = `
            <h1>Files</h1>
            <p>文件处理</p>
        `;
        //canvasArea.hidden = true;
        const response = await fetch("./api/files", 
                  { method: "GET",
                    cache: "no-store"});
        const html = await response.text(); 
        mainContent.innerHTML = mainContent.innerHTML +  html;
       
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
                        const filesPage =new FilesPage({workSpace,imageServiceClient,imageProcessor});
                        filesPage.loadJS(mainContent);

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

