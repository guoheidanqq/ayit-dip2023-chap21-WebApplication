
from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
from pathlib import Path
from fastapi.staticfiles import StaticFiles
from backend.routers.image_router import router as image_router

app = FastAPI(
    title="DIPWeb",
    description="Digital Image Processing Web Platform",
    version="1.0.0"
)

# 前端跨域配置
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# 项目目录
BASE_DIR = Path(__file__).resolve().parent.parent
FRONTEND_DIR = BASE_DIR / "frontend"

# 挂载用户上传图片
UPLOAD_DIR = BASE_DIR / "uploads"
# 前端 JavaScript 模块
JS_DIR = FRONTEND_DIR / "js"
IMAGE_EXAMPLES_DIR = BASE_DIR / "imageExamples"
CSS_DIR = FRONTEND_DIR / "css"
PHYSICS_SIMULATION_DIR = FRONTEND_DIR / "physicsSimulation"

app.mount(
    "/frontend",
    StaticFiles(
        directory=str(FRONTEND_DIR),
        html=True
    ),
    name="frontend"
)


app.mount(
    "/physicsSimulation",
    StaticFiles(directory=str(PHYSICS_SIMULATION_DIR)),
    name="physics-simulation"
)

app.mount(
    "/css",
    StaticFiles(directory=str(CSS_DIR)),
    name="frontend-css"
)

app.mount(
    "/image-examples",
    StaticFiles(directory=str(IMAGE_EXAMPLES_DIR)),
    name="image-examples"
)

app.mount(
    "/js",
    StaticFiles(directory=str(JS_DIR)),
    name="frontend-js"
)



app.mount(
    "/uploads",
    StaticFiles(directory=str(UPLOAD_DIR)),
    name="uploads"
)

# 注册图像路由
app.include_router(image_router)
@app.get("/api/examplesImages")
def get_image_examples():

    allowed_extensions = {
        ".jpg",
        ".jpeg",
        ".png",
        ".bmp",
        ".webp"
    }

    files = []

    for file_path in sorted(IMAGE_EXAMPLES_DIR.iterdir()):

        if not file_path.is_file():
            continue

        if file_path.suffix.lower() not in allowed_extensions:
            continue

        files.append({
            "name": file_path.name,
            "url": f"./image-examples/{file_path.name}"
        })

    return {
        "files": files
    }


@app.get("/api/physicsSimulation")
def filesHtmlResponse():
    filesPath = FRONTEND_DIR / "physicsSimulation.html"
    filesPageFileResponse = FileResponse(filesPath,
                                    headers={
            "Cache-Control": "no-store, no-cache, must-revalidate",
            "Pragma": "no-cache",
            "Expires": "0"
        })
    return filesPageFileResponse


@app.get("/api/audio")
def audioHtmlResponse():
    audioFileResponse = FileResponse(FRONTEND_DIR / "audio.html")
    return audioFileResponse


@app.get("/api/files")
def filesHtmlResponse():
    filesPath = FRONTEND_DIR / "files.html"
    filesPageFileResponse = FileResponse(filesPath,
                                    headers={
            "Cache-Control": "no-store, no-cache, must-revalidate",
            "Pragma": "no-cache",
            "Expires": "0"
        })
    return filesPageFileResponse

# 测试 API
@app.get("/api/hello")
def hello():
    return {
        "message": "Hello, DIPWeb!",
        "status": "success"
    }

# 测试 API
@app.get("/api/gray")
def gray():
    
    gray_path = FRONTEND_DIR / "gray.html"
    grayFileResponse = FileResponse(gray_path,
                                    headers={
            "Cache-Control": "no-store, no-cache, must-revalidate",
            "Pragma": "no-cache",
            "Expires": "0"
        });
    print("读取文件：", gray_path)
    print("文件是否存在：", gray_path.exists())
    print("文件内容：")
    print(gray_path.read_text(encoding="utf-8"))
    return grayFileResponse

# 返回网页
@app.get("/")
def index():
    return FileResponse(FRONTEND_DIR / "index.html")
