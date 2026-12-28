"""The drummer's hands in a real clip -> python drum_measure.py clip.mp4 hand_landmarker.task out.json
Per frame and hand: wrist and fingertip places in the picture (0..1 of the width), so the strike's rhythm, height and speed can be read off."""
import sys, json, cv2, mediapipe as mp
from mediapipe.tasks import python as T; from mediapipe.tasks.python import vision as V
L = V.HandLandmarker.create_from_options(V.HandLandmarkerOptions(base_options=T.BaseOptions(model_asset_path=sys.argv[2]), running_mode=V.RunningMode.VIDEO, num_hands=2, min_hand_detection_confidence=.3, min_tracking_confidence=.3, min_hand_presence_confidence=.3))
c = cv2.VideoCapture(sys.argv[1]); fps = c.get(5); i = 0; F = []
while True:
    ok, im = c.read()
    if not ok: break
    h, w = im.shape[:2]; im = cv2.resize(im, None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC); r = L.detect_for_video(mp.Image(image_format=mp.ImageFormat.SRGB, data=cv2.cvtColor(im, cv2.COLOR_BGR2RGB)), int(i * 1000 / fps))
    F.append(dict(t=round(i / fps, 3), h=[dict(side=r.handedness[k][0].category_name, p=[[round(q.x, 4), round(q.y * h / w, 4)] for q in (r.hand_landmarks[k][j] for j in (0, 5, 9, 12, 16))]) for k in range(len(r.hand_landmarks))])); i += 1
json.dump(dict(fps=fps, f=F), open(sys.argv[3], "w"))
