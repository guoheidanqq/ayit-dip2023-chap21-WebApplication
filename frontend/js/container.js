export  function  createApplication(){
    const originalCanvas = document.getElementById("originalCanvas");
    const processedCanvas = document.getElementById("processedCanvas");
    const ctxOriginal = originalCanvas.getContext("2d");
    const ctxProcessed = processedCanvas.getContext("2d");
    const mainContent = document.getElementById("mainContent");
    const canvasArea = document.getElementById("canvasArea");


    const navLinks = document.querySelectorAll("[data-page]");


    const app = {
        start: function(){
            console.log('Starting application...');
        }

        
    }


    return app;
}

