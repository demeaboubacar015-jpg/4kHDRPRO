import os
import cv2
import subprocess
from realesrgan import RealESRGANer

def enhance_video(input_path, output_path, model_path="./models/RealESRGAN_x4plus.pth"):
    # Charger le modèle Real-ESRGAN
    upsampler = RealESRGANer(
        model_path=model_path,
        scale=4,
        tile=256,
        tile_pad=10,
        pre_pad=0,
        half=True
    )

    # Extraire les frames avec OpenCV
    cap = cv2.VideoCapture(input_path)
    fourcc = cv2.VideoWriter_fourcc(*'mp4v')
    fps = cap.get(cv2.CAP_PROP_FPS)
    width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    out = cv2.VideoWriter("temp_output.mp4", fourcc, fps, (width*4, height*4))

    while True:
        ret, frame = cap.read()
        if not ret:
            break
        # Amélioration IA
        _, enhanced_frame = upsampler.enhance(frame, outscale=4)
        out.write(enhanced_frame)

    cap.release()
    out.release()

    # Export HDR avec FFmpeg
    cmd = f'ffmpeg -i temp_output.mp4 -vf "zscale=t=linear:npl=100,format=gbrpf32le,zscale=p=bt2020,tonemap=hable,zscale=p=bt709" -c:v hevc_nvenc -preset p1 -cq 18 -c:a copy {output_path}'
    subprocess.run(cmd, shell=True)

if __name__ == "__main__":
    input_path = "uploads/input.mp4"
    output_path = "exports/output.mp4"
    enhance_video(input_path, output_path)
