import { NumpyArray } from "./NumpyArray.js";

export class NumpyFactory {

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
        return new NumpyArray(
            data,
            [numberOfSamples, numberOfChannels],
            "float32"
        );
    }
}