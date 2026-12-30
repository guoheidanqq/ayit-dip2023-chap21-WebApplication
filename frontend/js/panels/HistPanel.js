import {Events} from '../core/Events.js';
import { EventBus } from '../core/EventBus.js';

export class HistPanel{

    constructor(options){
        this.eventBus = options.eventBus;
        this.workSpace = options.workSpace;
        this.imageProcessor = options.imageProcessor;
        
        const element = document.getElementById("histogramEchart");
        this.histogramEchart = echarts.init(element);
        console.log("HistPanel echarts init ");
        this.subscribeEvents(); 
        if(this.workSpace.activeDocument!=null){
            this.handler({imageDocument: this.workSpace.activeDocument});
        }
        
    }

    subscribeEvents(){
        this.eventBus.addEventListener(Events.FILE_OPEN,this.handler.bind(this));

    }

    async handler(eventData){
        this.imageDocument = eventData.imageDocument;
        console.log("HistPanel handler is working ");
        console.log(this.imageDocument);
        const histDict = await this.updateState(this.imageDocument);
        this.render(histDict);
        console.log(histDict);
    }

    async updateState(imageDocument){
        const imageData = imageDocument.imageData;
        const operationName = "histogram"
        const operationParams= {};
        const histDict = this.imageProcessor.getHistogramDict(imageData,operationName, operationParams);    
        console.log(histDict); //TODO: 
        console.log("HistPanel updateState is working ");    
        return histDict;
    }

    render(histDict){

        let totalPixel = 0;
        for (let i = 0; i < histDict.R.length; i++) {
            totalPixel += histDict.R[i];
        }

        const normalize = (histogram)=> {
            return histogram.map((value) => (value / totalPixel) );
        };
    
        histDict.R = normalize(histDict.R);
        histDict.G = normalize(histDict.G);
        histDict.B = normalize(histDict.B);

        const option = {
            tooltip: {
                trigger: "axis"
            },
    
            legend: {
                data: ["R", "G", "B"]
            },
    
            xAxis: {
                type: "category",
                name: "Pixel Value",
                data: Array.from({ length: 256 }, (_, i) => i)
            },
    
            yAxis: {
                type: "value",
                name: "Frequency"
            },
    
            series: [
                {
                    name: "R",
                    type: "line",
                    data: histDict.R,
                    showSymbol: false
                },
                {
                    name: "G",
                    type: "line",
                    data: histDict.G,
                    showSymbol: false
                },
                {
                    name: "B",
                    type: "line",
                    data: histDict.B,
                    showSymbol: false
                }
            ]
        };
    
        this.histogramEchart.setOption(option);
    }
}