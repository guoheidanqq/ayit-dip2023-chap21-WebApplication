import { NumpyArray } from "./NumpyArray.js";

export class NumpyFactory {
    static fromImageData(imageData) {

        const width = imageData.width;
        const height = imageData.height;
        const channels = 3;
    
        // 获取 RGBA 像素数据
        const data = new Uint8Array(width*height*channels);
    
        // 创建 NumpyArray
        const numpyData = new NumpyArray(
            data,
            [height, width, channels],
            "uint8",
            "HWC"

        );

        const sourceData = imageData.data;
        for (let i =0,j=0; i < sourceData.length; i = i+ 4,j=j + 3) {
            data[j] = sourceData[i];
            data[j+1] = sourceData[i+1];
            data[j+2] = sourceData[i+2];
            
        }
    
        return numpyData;
    }

    static async fromAudioFile(file) {

        // 1. Read file
        const arrayBuffer = await file.arrayBuffer();

        // 2. Decode audio
        const audioContext = new AudioContext();

        const audioBuffer =
            await audioContext.decodeAudioData(arrayBuffer);

        // 3. Get information
        const numberOfChannels = audioBuffer.numberOfChannels;
        const numberOfSamples = audioBuffer.length;

        // 4. Create data
        const data = new Float32Array(
            numberOfSamples * numberOfChannels
        );

        // 5. Copy channel data
        for (let i = 0; i < numberOfSamples; i++) {

            for (let channel = 0; channel < numberOfChannels; channel++) {

                data[i * numberOfChannels + channel] =
                    audioBuffer.getChannelData(channel)[i];

            }
        }

        await audioContext.close();

        // 6. Create NumpyArray

        const numpyData = new NumpyArray(
            data,
            [numberOfSamples, numberOfChannels],
            "float32"
        )
        const sampleRate = audioBuffer.sampleRate;
        const duration = audioBuffer.duration;


        const timeData = new Float32Array(numberOfSamples);

        for (let i = 0; i < numberOfSamples; i++) {
            timeData[i] = i / sampleRate;
        }
        const numpyTime = new NumpyArray(
            timeData,
            [numberOfSamples],
            "float32"
        );
        return {
            numpyData: numpyData,
            numpyTime: numpyTime,
            sampleRate:sampleRate,
            duration:duration
        };
    }
}