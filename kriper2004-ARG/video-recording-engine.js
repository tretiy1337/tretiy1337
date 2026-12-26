/**
 * TRETIY1337 reusable browser video recording engine
 * Captures a CanvasRenderingContext2D canvas with MediaRecorder.
 */
export class VideoRecordingError extends Error {
  constructor(message, cause) {
    super(message, { cause });
    this.name = "VideoRecordingError";
  }
}

export function chooseRecordingMimeType(format = "webm") {
  if (!globalThis.MediaRecorder?.isTypeSupported) return null;
  const candidates = format === "mp4"
    ? ["video/mp4;codecs=avc1.42E01E,mp4a.40.2", "video/mp4;codecs=avc1.4D002A,mp4a.40.2", "video/mp4"]
    : ["video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm"];
  return candidates.find(type => MediaRecorder.isTypeSupported(type)) || null;
}

export function waitForFrame(signal, delayMs) {
  if (delayMs <= 0) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal.reason || new DOMException("Aborted", "AbortError"));
    };
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, delayMs);
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

export async function recordCanvas(canvas, options = {}) {
  const {
    format = "webm", fps = 30, videoBitsPerSecond = 8_000_000,
    audioBitsPerSecond = 192_000, audioBuffer, signal, onState, render
  } = options;

  if (!(canvas instanceof HTMLCanvasElement)) throw new TypeError("recordCanvas expects an HTMLCanvasElement");
  if (!canvas.width || !canvas.height) throw new VideoRecordingError("Canvas must have a non-zero width and height");
  if (!globalThis.MediaRecorder || !canvas.captureStream) throw new VideoRecordingError("Canvas recording is not supported in this browser");
  if (signal?.aborted) throw signal.reason || new DOMException("Aborted", "AbortError");

  const mimeType = chooseRecordingMimeType(format);
  if (!mimeType) throw new VideoRecordingError(`No supported ${format.toUpperCase()} recording format`);

  let audioContext, audioSource, canvasStream, recorder, combinedStream;
  const chunks = [];
  try {
    onState?.("preparing");
    canvasStream = canvas.captureStream(fps);
    const tracks = [...canvasStream.getVideoTracks()];

    if (audioBuffer) {
      const AudioContextClass = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!AudioContextClass) throw new VideoRecordingError("Web Audio is not supported");
      audioContext = new AudioContextClass();
      await audioContext.resume();
      const destination = audioContext.createMediaStreamDestination();
      audioSource = audioContext.createBufferSource();
      audioSource.buffer = audioBuffer;
      audioSource.connect(destination);
      tracks.push(...destination.stream.getAudioTracks());
    }

    combinedStream = new MediaStream(tracks);
    recorder = new MediaRecorder(combinedStream, { mimeType, videoBitsPerSecond, audioBitsPerSecond });
    recorder.addEventListener("dataavailable", event => {
      if (event.data?.size) chunks.push(event.data);
    });
    const stopped = new Promise((resolve, reject) => {
      recorder.addEventListener("stop", resolve, { once: true });
      recorder.addEventListener("error", event => reject(event.error || new VideoRecordingError("MediaRecorder failed")), { once: true });
    });

    onState?.("recording");
    recorder.start(250);
    audioSource?.start();
    const abortRecording = () => {
      if (recorder && recorder.state !== "inactive") recorder.stop();
    };
    signal?.addEventListener("abort", abortRecording, { once: true });

    try {
      await render?.({ signal, waitForFrame });
    } finally {
      if (recorder.state !== "inactive") recorder.stop();
    }
    await stopped;
    signal?.removeEventListener("abort", abortRecording);
    if (signal?.aborted) throw signal.reason || new DOMException("Aborted", "AbortError");

    const blob = new Blob(chunks, { type: recorder.mimeType || mimeType });
    if (!blob.size) throw new VideoRecordingError("The recording is empty");
    onState?.("complete");
    return blob;
  } catch (error) {
    onState?.("error");
    if (error instanceof VideoRecordingError || error?.name === "AbortError") throw error;
    throw new VideoRecordingError("Could not record the canvas", error);
  } finally {
    if (recorder && recorder.state !== "inactive") {
      try { recorder.stop(); } catch {}
    }
    audioSource?.stop();
    combinedStream?.getTracks().forEach(track => track.stop());
    canvasStream?.getTracks().forEach(track => track.stop());
    if (audioContext && audioContext.state !== "closed") await audioContext.close().catch(() => {});
  }
}

export function downloadRecording(blob, filename = "recording.webm") {
  if (!(blob instanceof Blob) || !blob.size) throw new VideoRecordingError("There is no recording to download");
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
