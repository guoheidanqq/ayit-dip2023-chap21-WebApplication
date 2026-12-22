

export class AudioPage{

    constructor(options){
        this.workSpace = options.workSpace;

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
        audioFileSelect.addEventListener("change", function () {

            const file = this.files[0];

            if (!file) {
                return;
            }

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


        // Audio Events
        audioPlayer.addEventListener("play", function () {
            playButton.textContent = "Pause";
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