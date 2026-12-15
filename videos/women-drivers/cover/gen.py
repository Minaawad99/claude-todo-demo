import json,base64,sys,urllib.request,os
B='/home/user/claude-todo-demo/brand/eh-elhekaya/'
P=json.load(open('prompts.json'))
for k in (sys.argv[1:] or P):
  v=P[k]; ref=base64.b64encode(open(B+v['ref'],'rb').read()).decode()
  body={"contents":[{"parts":[{"inline_data":{"mime_type":"image/jpeg","data":ref}},{"text":v['prompt']}]}],
        "generationConfig":{"responseModalities":["IMAGE"],"imageConfig":{"aspectRatio":"9:16"}}}
  r=urllib.request.Request("https://generativelanguage.googleapis.com/v1beta/models/gemini-3.1-flash-image-preview:generateContent",data=json.dumps(body).encode(),headers={"Content-Type":"application/json","x-goog-api-key":"dummy"})
  try: j=json.load(urllib.request.urlopen(r,timeout=300))
  except urllib.error.HTTPError as e: print(k,'HTTP',e.code,e.read()[:1500].decode()); continue
  for p in j['candidates'][0]['content']['parts']:
    if 'inlineData' in p: open(k+'.png','wb').write(base64.b64decode(p['inlineData']['data'])); print(k,'ok')
