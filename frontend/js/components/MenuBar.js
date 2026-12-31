export class MenuBar{

    constructor(containerDiv){
        this.containerDiv = containerDiv;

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

    }

}
