import sys,json,cv2,numpy as np,mediapipe as mp
from mediapipe.tasks import python as P
from mediapipe.tasks.python import vision as V
n=sys.argv[1]; cap=cv2.VideoCapture(f'v/{n}.mp4'); fps=cap.get(5)
o=V.PoseLandmarkerOptions(base_options=P.BaseOptions(model_asset_path='models/pose.task'),running_mode=V.RunningMode.VIDEO,num_poses=1)
L=V.PoseLandmarker.create_from_options(o); out=[]; i=0; shots=[]; N=int(cap.get(7)); pick=set(int(N*k/10) for k in range(10))
E=[(11,12),(11,13),(13,15),(12,14),(14,16),(11,23),(12,24),(23,24),(23,25),(25,27),(24,26),(26,28),(27,31),(28,32),(15,19),(16,20)]
while True:
    ok,f=cap.read()
    if not ok: break
    r=L.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB,data=cv2.cvtColor(f,cv2.COLOR_BGR2RGB)),int(i*1000/fps))
    h,w=f.shape[:2]
    if r.pose_landmarks:
        p=[[q.x*w,q.y*h,q.z*w,q.visibility] for q in r.pose_landmarks[0]]; W=[[q.x,q.y,q.z] for q in r.pose_world_landmarks[0]]
        out.append({'t':i/fps,'p':p,'w':W})
    if i in pick:
        if r.pose_landmarks:
            for a,b in E: cv2.line(f,(int(p[a][0]),int(p[a][1])),(int(p[b][0]),int(p[b][1])),(0,0,255) if a%2 else (0,255,0),2)
        cv2.putText(f,f'{i/fps:.1f}',(5,25),0,.8,(0,255,255),2); shots.append(cv2.resize(f,(400,int(400*h/w))))
    i+=1
json.dump({'fps':fps,'f':out},open(n+'.json','w')); shots=shots[:10]
cv2.imwrite(n+'_p.png',np.vstack([np.hstack(shots[:5]),np.hstack(shots[5:10])])); print(n,fps,i,len(out),w,h)
