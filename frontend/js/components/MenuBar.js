import { Events } from "../core/Events.js";
import {MenuEvents} from "../core/MenuEvents.js";


export class MenuBar{

    constructor(options){
        this.containerDiv = options.menuBarDiv;
        this.eventBus = options.eventBus;

    }

    async init(){
        // 1. 请求 HTML 文件
        const response = await fetch(
            "./frontend/menuBar.html"
        );

        // 2. 检查请求是否成功
        if (!response.ok) {
            throw new Error("Failed to load menuBar.html");
        }

        // 3. 将响应内容读取为字符串
        const html = await response.text();

        // 4. 插入占位容器
        this.containerDiv.innerHTML = html;

        this.containerDiv.addEventListener("click", (event) => {
            const menuItem = event.target.closest(".menu-item");
            if(!menuItem)
                return;
            console.log("menu clicked" + " "+ menuItem.dataset.menu); 
            this.eventBus.dispatchEvent(Events.MENU_EVENTS.ITEM_CLICK,menuItem.dataset.menu);
            



        });




    }

}
