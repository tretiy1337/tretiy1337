# Video engine attribution

The file `video-recording-engine.js` is reused from this repository owned by TRETIY1337:

- Source: https://github.com/tretiy1337/Watermark-Studio/blob/main/video-recording-engine.js
- Original project: https://github.com/tretiy1337/Watermark-Studio
- Copyright: Copyright (c) 2026 TRETIY1337
- License: MIT

The module records a Canvas 2D element with MediaRecorder, optionally mixing an AudioBuffer. MP4 is available only when the current browser reports a supported MP4 MediaRecorder MIME type. WebM is provided as a compatibility fallback.

The generator uses this module directly; it does not pretend an MP4 was created when the browser only supports WebM.
