export class EventSchemas {

    static FILE_OPEN = {
        document: "Document"
    };

    static IMAGE_CHANGED = {
        document: "ImageDocument"
    };

    static ROI_CHANGED = {
        document: "ImageDocument",
        roi: {
            x: "number",
            y: "number",
            width: "number",
            height: "number"
        }
    };

    static CURSOR_MOVED = {
        x: "number",
        y: "number"
    };

}