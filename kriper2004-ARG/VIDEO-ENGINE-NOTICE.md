# Video engine attribution and license

The file `video-recording-engine.js` is reused from:

- Source: https://github.com/tretiy1337/Watermark-Studio/blob/main/video-recording-engine.js
- Original project: https://github.com/tretiy1337/Watermark-Studio
- Copyright: Copyright (c) 2026 TRETIY1337

The module records a Canvas 2D element with MediaRecorder and can optionally mix an AudioBuffer. MP4 is available only when the current browser reports a supported MP4 MediaRecorder MIME type. WebM is provided as a compatibility fallback.

The generator uses this module directly. It does not label a WebM recording as MP4 when the browser lacks MP4 support.

## MIT License

Copyright (c) 2026 TRETIY1337

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
