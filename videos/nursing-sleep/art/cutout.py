#!/usr/bin/env python3
"""Make the white background of a generated drawing transparent (only the background joined to the border), so the
graph paper does not show through the figure. python3 cutout.py in.jpg out.png"""
import sys, cv2, numpy as np
im = cv2.imread(sys.argv[1]); h, w = im.shape[:2]
b = np.concatenate([im[0], im[-1], im[:, 0], im[:, -1]]); bg = np.median(b, 0)
d = np.linalg.norm(im.astype(np.float32) - bg, axis=2)
near = (d < 22).astype(np.uint8)
lab = cv2.connectedComponents(near, connectivity=4)[1]
edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
outside = np.isin(lab, list(edge))
a = np.ones((h, w), np.float32)
a[outside] = np.clip((d[outside] - 4) / 18, 0, 1)
a = cv2.GaussianBlur(a, (0, 0), 1.2)
rgba = np.dstack([im, (a * 255).astype(np.uint8)])
cv2.imwrite(sys.argv[2], rgba, [cv2.IMWRITE_PNG_COMPRESSION, 9])
