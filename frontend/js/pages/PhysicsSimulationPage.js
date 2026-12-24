

export class PhysicsSimulationPage{
    constructor(options){
        this.workSpace = options.workSpace
        console.log("PhysicsSimulation js loaded");
        this.simulationViewer = document.getElementById("simulationViewer");
        this.simulationFrame = document.getElementById("simulationFrame");
        this.simulationList = document.getElementById("simulationList");
        this.backButton = document.getElementById("backButton");

    }

    loadJS(){
        console.log("PhysicsSimulation js loaded");
        this.simulationList.addEventListener("click", event => {

            // 1. 找到用户点击的仿真项目
            const item = event.target.closest("[data-simulation]");

            // 2. 如果没有找到对应项目，就结束
            if (!item) return;

            // 3. 读取 HTML 中的 data-simulation
            const fileName = item.dataset.simulation;

            // 4. 加载对应的仿真页面
            this.simulationFrame.src =
                `./physicsSimulation/${fileName}`;

            // 5. 显示仿真区域
            this.simulationList.hidden = true;
            this.simulationViewer.hidden = false;

        });


        this.backButton.addEventListener("click", () => {
            this.simulationFrame.src = "";
            this.simulationList.hidden = false;
            this.simulationViewer.hidden = true;
        });
    }


}