# the 21 hand joints of every frame of a real video (MediaPipe hand landmarker): python hand_video.py clip.mp4 out.json ; the video is only measured
import sys,os,json,cv2,mediapipe as mp,numpy as np
from mediapipe.tasks import python as P
from mediapipe.tasks.python import vision as V
src,o=sys.argv[1:3]; cap=cv2.VideoCapture(src); fps=cap.get(5)
L=V.HandLandmarker.create_from_options(V.HandLandmarkerOptions(base_options=P.BaseOptions(model_asset_path=os.path.join(sys.prefix,"hand.task")),running_mode=V.RunningMode.VIDEO,num_hands=1,min_hand_detection_confidence=.4))
R=[];i=0
while True:
    ok,f=cap.read()
    if not ok: break
    h,w=f.shape[:2]; k=720/max(h,w)
    if k>1: f=cv2.resize(f,None,fx=k,fy=k)
    r=L.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(f,cv2.COLOR_BGR2RGB)),int(i*1000/fps))
    if r.hand_landmarks: H,W=f.shape[:2]; R.append({"t":i/fps,"p":[[q.x*W,q.y*H] for q in r.hand_landmarks[0]],"w":[[q.x,q.y,q.z] for q in r.hand_world_landmarks[0]]})
    i+=1
json.dump({"fps":fps,"f":R},open(o,"w"))
def ang(p,a,b): return np.degrees(np.arctan2(p[b][0]-p[a][0],-(p[b][1]-p[a][1])))
T=[];
for r in R:
    p=r["p"]; A=[ang(p,a,b) for a,b in((5,8),(9,12),(13,16),(17,20))]; ex=[np.hypot(p[b][0]-p[a][0],p[b][1]-p[a][1])/np.hypot(p[0][0]-p[9][0],p[0][1]-p[9][1]) for a,b in((5,8),(9,12),(13,16),(17,20))]; T.append([r["t"]]+A+ex)
T=np.array(T); print(os.path.basename(src),fps,len(R),"of",i)
for r in T[::max(1,int(len(T)/14))]: print("%.2f | ang %4.0f %4.0f %4.0f %4.0f | ext %.2f %.2f %.2f %.2f"%tuple(r))
