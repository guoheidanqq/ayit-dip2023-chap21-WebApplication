
from fastapi import APIRouter, Response, UploadFile, File, HTTPException, Form
from fastapi.responses import JSONResponse
from fastapi import Body
from pathlib import Path
from io import BytesIO
from fastapi.responses import StreamingResponse
import uuid
import cv2
import json
import numpy as np


router = APIRouter(
    prefix="/api/image",
    tags=["Image"]
)



# 项目根目录
BASE_DIR = Path(__file__).resolve().parents[2]

# 用户上传目录
UPLOAD_DIR = BASE_DIR / "uploads/images"
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)


    
    


@router.post("/process/numpyArray")
async def image_processor_numpyArray_api(params:str=Form(...),
                              imageData: bytes = File(...)):
    
    '''
    {
    "operationName": "gaussian_blur",

    "imageInfos: {
        "shape":[256,256,3]
        "dtype": "uint8",
        "layout": "HWC"
    },

    "operationParams": {
        "sigma": 1.5,
        "kernel_size": 5
    }
}
    '''
    request = json.loads(params)
    imageInfos = request["imageInfos"]
    operationName = request["operationName"]   
    operationParams = request["operationParams"]
    shape = imageInfos["shape"]
    dtype = imageInfos["dtype"]
    numpyData = np.frombuffer(imageData, dtype=dtype)
    numpyArray = numpyData.reshape(shape)
    
    if operationName == "noise":
        result = noise_processor(operationParams,numpyArray) 
 
    else:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported operation: {operationName}"
        )
        
        
    
    resultBytes = result.tobytes()
    resultInfos = {
    "shape": result.shape,
    "dtype": str(result.dtype),
    "layout": "HWC" if result.ndim == 3 else "HW"
    }
        # 5. 创建 HTTP Response
    response = Response(
        content=resultBytes,
        media_type="application/octet-stream",
        headers={
            "ResponseImageInfos": json.dumps(resultInfos)
        }
    )
    
    return response

def noise_processor(operationParams, numpyArray):

    result = numpyArray.copy()

    randomArray = np.random.random(numpyArray.shape)

    result[randomArray < 0.1] = 0
    result[randomArray > 0.9] = 255

    return result


@router.post("/process")
async def image_processor_api(params:str=Form(...),
                              imageData: bytes = File(...)):
    
    '''
    {
    "operationName": "gaussian_blur",

    "imageInfos: {
        "width": 512,
        "height": 512,
        "channels": 4,
        "dtype": "uint8",
        "layout": "HWC"
    },

    "operationParams": {
        "sigma": 1.5,
        "kernel_size": 5
    }
}
    '''
    request = json.loads(params)
    operationName = request["operationName"]
    imageInfos = request["imageInfos"]
    operationParams = request["operationParams"]
    if operationName == "color2gray":
        result = color2gray_processor(imageInfos,operationParams,imageData) 
        

    elif operationName == "gaussian_blur":
        result = gaussian_blur_processor(imageInfos,operationParams,imageData)
    elif operationName == "histogram":
        result = histogram_processor(imageInfos,operationParams,imageData)
        response = JSONResponse(content=result)
        return response
    elif operationName =="binary":
        result = binary_processor(imageInfos,operationParams,imageData);
    
    else:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported operation: {operationName}"
        )
            
        
    
    resultBytes = result.tobytes()
    resultInfos = {
    "width": result.shape[1],
    "height": result.shape[0],
    "channels": result.shape[2] if result.ndim == 3 else 1,
    "dtype": str(result.dtype),
    "layout": "HWC" if result.ndim == 3 else "HW"
    }
        # 5. 创建 HTTP Response
    response = Response(
        content=resultBytes,
        media_type="application/octet-stream",
        headers={
            "ResponseImageInfos": json.dumps(resultInfos)
        }
    )
    
    return response
def binary_processor(imageInfos, operationParams, imageData):

    width = imageInfos["width"]
    height = imageInfos["height"]
    channels = imageInfos["channels"]
    dtype = imageInfos["dtype"]

    # 将二进制数据转换为 NumPy 数组
    image = np.frombuffer(imageData, dtype=dtype)

    # 恢复图像的 HWC 结构
    image = image.reshape(height, width, channels)

    threshold = operationParams.get("threshold", 127)
    

    result = cv2.cvtColor(image, cv2.COLOR_RGBA2GRAY)
    _, result = cv2.threshold(result, threshold, 255, cv2.THRESH_BINARY)

    return result

    

def histogram_processor(imageInfos, operationParams, imageData):

    width = imageInfos["width"]
    height = imageInfos["height"]
    channels = imageInfos["channels"]
    dtype = imageInfos["dtype"]

    # 将二进制数据转换为 NumPy 数组
    image = np.frombuffer(imageData, dtype=dtype)

    # 恢复图像的 HWC 结构
    image = image.reshape(height, width, channels)

    # 计算 R 通道直方图
    histR = cv2.calcHist(
        [image], [0], None, [256], [0, 256]
    )

    # 计算 G 通道直方图
    histG = cv2.calcHist(
        [image], [1], None, [256], [0, 256]
    )

    # 计算 B 通道直方图
    histB = cv2.calcHist(
        [image], [2], None, [256], [0, 256]
    )

    return {
        "R": histR.flatten().tolist(),
        "G": histG.flatten().tolist(),
        "B": histB.flatten().tolist()
    }



def gaussian_blur_processor(imageInfos, operationParams, imageData):

    width = imageInfos["width"]
    height = imageInfos["height"]
    channels = imageInfos["channels"]
    dtype = imageInfos["dtype"]

    # 将二进制数据转换为 NumPy 数组
    image = np.frombuffer(imageData, dtype=dtype)

    # 恢复图像的 HWC 结构
    image = image.reshape(height, width, channels)

    # 获取高斯模糊参数
    kernel_size = operationParams.get("kernel_size", 5)
    sigma = operationParams.get("sigma", 1.5)

    # 执行高斯模糊
    print("Before GaussianBlur:")
    print("Shape:", image.shape)
    print("Dtype:", image.dtype)
    result = cv2.GaussianBlur(
        image,
        (kernel_size, kernel_size),
        sigma
    )
    print("After GaussianBlur:")
    print("Shape:", result.shape)
    print("Dtype:", result.dtype)

    return result


def color2gray_processor(imageInfos,opertionParams,imageData):
     width = imageInfos["width"]
     hight = imageInfos["height"]
     channels = imageInfos["channels"]
     dtype =  imageInfos["dtype"]
     layout = imageInfos["layout"]
     image = np.frombuffer(imageData,dtype=dtype)
     image = image.reshape(hight,width,channels)
     result = cv2.cvtColor(image,cv2.COLOR_RGBA2GRAY)
     return result
     
     
     

@router.post("/color2gray")

async   def color2gray(fileName:str=Body(..., embed=True)):
    filePath = UPLOAD_DIR / fileName
    img = cv2.imread(str(filePath))
    gray = cv2.cvtColor(img,cv2.COLOR_BGR2GRAY)
    success,encodedImage = cv2.imencode(".jpg",gray)
    if success == False:
        raise HTTPException(
            status_code=400,
            detail="Failed to encode image"
        )
    
    response = StreamingResponse(
        BytesIO(encodedImage.tobytes()),
        media_type="image/jpeg"
    )
    return response





@router.post("/upload")
async def upload_image(file: UploadFile = File(...)):

    # 1. 检查文件格式
    suffix = Path(file.filename or "").suffix.lower()

    allowed_extensions = {
        ".jpg", ".jpeg", ".png", ".bmp", ".webp"
    }

    if suffix not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail="Unsupported image format"
        )

    # 2. 生成唯一文件名
    filename = f"{uuid.uuid4().hex}{suffix}"

    # 3. 构造保存路径
    save_path = UPLOAD_DIR / filename

    # 4. 读取并保存文件
    content = await file.read()

    if not content:
        raise HTTPException(
            status_code=400,
            detail="Empty file"
        )

    with open(save_path, "wb") as f:
        f.write(content)

    # 5. 返回结果
    return {
        "message": "Upload successful",
        "source": "upload",
        "filename": filename,
        "url": f"/uploads/{filename}"
    }