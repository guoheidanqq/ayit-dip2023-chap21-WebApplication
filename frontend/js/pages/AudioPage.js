import { NumpyArray } from "../datatypes/NumpyArray.js";
import { NumpyFactory } from "../datatypes/NumpyFactory.js";

export class AudioPage{

    constructor(options){
        this.workSpace = options.workSpace;
        this.numpyData = null;

    }

    downsample(data, step) {

        const result = [];
    
        for (let i = 0; i < data.length; i += step) {
            result.push(data[i]);
        }
    
        return result;
    }

    loadJS(mainContent){


        // DOM Elements
        const uploadButton = document.getElementById("uploadButton");
        const audioFileSelect = document.getElementById("audioFileSelect");
        const audioPlayer = document.getElementById("audioPlayer");
        const playButton = document.getElementById("playButton");
        const fileName = document.getElementById("fileName");

        const canvas = document.getElementById("audioCanvas");
        const ctx = canvas.getContext("2d");
        // ECharts
        const eChartsDom = document.getElementById("audioEChart");
        const audioEchart = echarts.init(eChartsDom);

        const zoomEChartDom = document.getElementById("audioZoomEChart");
        const zoomAudioEchart = echarts.init(zoomEChartDom);
        zoomAudioEchart.setOption({
            xAxis: {
                type: "value",
                min: -1,
                max: 1
            },
        
            yAxis: {
                type: "value",
                min: -1,
                max: 1
            },
        
            series: [{
                type: "line",
                data: [
                    [-1.0, 0],
                    [-0.9, 0.2],
                    [-0.8, 0.5],
                    [-0.7, 0.8],
                    [-0.6, 0.4],
                    [-0.5, 0],
                    [-0.4, -0.3],
                    [-0.3, -0.7],
                    [-0.2, -0.4],
                    [-0.1, 0.1],
                    [0.0, 0.5],
                    [0.1, 0.9],
                    [0.2, 0.3],
                    [0.3, -0.2],
                    [0.4, -0.6],
                    [0.5, -0.1],
                    [0.6, 0.4],
                    [0.7, 0.7],
                    [0.8, 0.2],
                    [0.9, 0]
                ],
                showSymbol: false,
                lineStyle: {
                    width: 1,
                    color: "#2196f3"
                }
            }]
        });



        audioEchart.setOption({

            xAxis: {
                type: "category",
                show: false
            },
        
            yAxis: {
                type: "value",
                min: -1,
                max: 1
            },
        
            series: [{
                type: "line",
                data: [
                    0, 0.2, 0.5, 0.8, 0.4,
                    0, -0.3, -0.7, -0.4, 0.1,
                    0.5, 0.9, 0.3, -0.2, -0.6,
                    -0.1, 0.4, 0.7, 0.2, 0
                ],
                showSymbol: false,
                lineStyle: {
                    width: 1,
                    color: "#2196f3"
                }
            }]
        
        });




        let audioURL = null;


        // Draw Canvas
        function drawCanvas() {

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            ctx.fillStyle = "#fafafa";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Center Line
            ctx.strokeStyle = "#cccccc";
            ctx.lineWidth = 1;

            ctx.beginPath();
            ctx.moveTo(0, canvas.height / 2);
            ctx.lineTo(canvas.width, canvas.height / 2);
            ctx.stroke();
        }


        // Initialize Canvas
        drawCanvas();


        // Upload Button Click
        uploadButton.addEventListener("click", function () {
            audioFileSelect.click();
        });


        // WAV File Selection
        audioFileSelect.addEventListener("change", async (event)=> {

            const file = event.target.files[0];

            if (!file) {
                return;
            }

            const result = await NumpyFactory.fromAudioFile(file);
            this.numpyData = result.numpyData;
            this.numpyTime = result.numpyTime;
            this.sampleRate = result.sampleRate;
            this.duration  = result.duration;
           
            const leftChannel = this.numpyData.sliceLast(0);
            const displayData = this.downsample(leftChannel.data, 1000);
            const displayTime = this.downsample(this.numpyTime.data, 1000);
            const displayAmpTime = displayTime.map((time,i)=>
                                        [time,displayData[i]
                                        ]);

            console.log(this.numpyData);
            console.log(this.duraion);
            console.log(this.displayTime);

            audioEchart.setOption({
                xAxis: {
                    type: "value",
                    name: "Time (s)",
                    min: 0,
                    max: this.duration
                },
            
                yAxis: {
                    type: "value",
                    min: -1,
                    max: 1
                },

                graphic: [{
                    type: "rect",
                    shape: {
                        width: 12,
                        height: 250
                    },
                    position: audioEchart.convertToPixel(
                        "grid",
                        [0, 0]
                    ),
                    invisible: false,
                    draggable: true,
                    cursor: "ew-resize",
                    style: {
                        fill: "rgba(255, 0, 0, 0.2)",
                        stroke: "red",
                        lineWidth: 1
                    },
                     // 在这里添加拖动事件
                    ondrag: function () {

                        const point = audioEchart.convertFromPixel(
                            "grid",
                            this.position
                        );

                        const newTime = Math.max(
                            0,
                            Math.min(point[0], audioPlayer.duration)
                        );

                        audioPlayer.currentTime = newTime;
                         // 立即更新红色指针
                        audioEchart.setOption({
                            series: [{
                                markLine: {
                                    data: [
                                        { xAxis: newTime }
                                    ]
                                }
                            }]
                        });
                    }
                }],
            
                series: [{
                    type: "line",
                    data: displayAmpTime,
                    showSymbol: false,

                    markLine: {
                        symbol: "none",
                        lineStyle: {
                            type: "solid",
                            color: "red",
                            width: 2
                        },
                        data: [ { xAxis: 0 } ]
                    }
                }]
            });

            // Release previous audio URL
            if (audioURL) {
                URL.revokeObjectURL(audioURL);
            }

            // Create audio URL
            audioURL = URL.createObjectURL(file);

            // Load audio
            audioPlayer.src = audioURL;
            audioPlayer.load();

            // Update UI
            fileName.textContent = file.name;
            playButton.disabled = false;

            // Reset button
            playButton.textContent = "Play";
        });


        // Play / Pause
        playButton.addEventListener("click", function () {

            if (!audioPlayer.src) {
                return;
            }

            if (audioPlayer.paused) {
                audioPlayer.play().catch(error => {
                    console.error("Audio playback failed:", error);
                });
            } else {
                audioPlayer.pause();
            }
        });



        function playHeadUpdate(){
            const currentTime = audioPlayer.currentTime;
            audioEchart.setOption({
                series: [{
                    markLine: {
                        data: [{ xAxis: currentTime }]
                    }
                }]
            });

            if (!audioPlayer.paused) {
                requestAnimationFrame(playHeadUpdate);
            }
            


        }

        // Audio Events
        audioPlayer.addEventListener("play", function () {
            playButton.textContent = "Pause";
            playHeadUpdate();
        });

        audioPlayer.addEventListener("pause", function () {
            playButton.textContent = "Play";
        });

        audioPlayer.addEventListener("ended", function () {
            playButton.textContent = "Play";
        });


        // Release URL when leaving page
        window.addEventListener("beforeunload", function () {

            if (audioURL) {
                URL.revokeObjectURL(audioURL);
            }

        });



    }
}