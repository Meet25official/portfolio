#!/usr/bin/env python3
"""
Hero video processing pipeline for Meet Sarvaiya's portfolio.
Processes intro.mp4 into seamless looping hero.mp4 and hero.webm,
and generates portrait-bust.webp and og.jpg.
"""

import os
import sys
import subprocess
import wave
import struct

# Add local py_modules to sys.path if present
current_dir = os.path.dirname(os.path.abspath(__file__))
workspace_dir = os.path.dirname(current_dir)
py_modules_path = os.path.join(workspace_dir, 'py_modules')
if os.path.exists(py_modules_path) and py_modules_path not in sys.path:
    sys.path.insert(0, py_modules_path)

import numpy as np

def find_ffmpeg():
    # 1. Project node_modules ffmpeg installer
    local_ff = os.path.join(workspace_dir, 'node_modules', '@ffmpeg-installer', 'darwin-arm64', 'ffmpeg')
    if os.path.isfile(local_ff) and os.access(local_ff, os.X_OK):
        return local_ff
    # 2. System ffmpeg
    for path in ['/opt/homebrew/bin/ffmpeg', '/usr/local/bin/ffmpeg', '/usr/bin/ffmpeg']:
        if os.path.isfile(path) and os.access(path, os.X_OK):
            return path
    # 3. Fallback to which
    res = subprocess.run(['which', 'ffmpeg'], capture_output=True, text=True)
    if res.returncode == 0:
        return res.stdout.strip()
    raise FileNotFoundError("Could not find ffmpeg binary")

def run_command(cmd, desc="Running command"):
    print(f"--> {desc}...")
    res = subprocess.run(cmd, capture_output=True, text=True)
    if res.returncode != 0:
        print(f"Error ({desc}):\nSTDOUT: {res.stdout}\nSTDERR: {res.stderr}")
        raise RuntimeError(f"Command failed: {' '.join(cmd)}")
    return res

def main():
    ffmpeg = find_ffmpeg()
    print(f"Using ffmpeg at: {ffmpeg}")

    input_video = os.path.join(workspace_dir, 'intro.mp4')
    if not os.path.isfile(input_video):
        raise FileNotFoundError(f"Source video not found: {input_video}")

    public_dir = os.path.join(workspace_dir, 'public')
    hero_dir = os.path.join(public_dir, 'hero')
    temp_dir = os.path.join(workspace_dir, '.hero_temp')
    os.makedirs(hero_dir, exist_ok=True)
    os.makedirs(temp_dir, exist_ok=True)

    # 1. Video parameters
    # Source is 1920x1080, person center is x=960, top of head is y=67, feet at 1056.
    # We crop full height 1080 and proportional 4:5 width 864 centered at x=528, y=0.
    # Scale to 768x960 (exact 4:5 aspect ratio).
    # Whiten background perfectly: colorlevels=rimax=0.91:gimax=0.91:bimax=0.91
    crop_w, crop_h = 864, 1080
    crop_x, crop_y = 528, 0
    scale_w, scale_h = 768, 960

    print("Step 1: Detecting bounds & preparing video filters...")
    vf_base = f"crop={crop_w}:{crop_h}:{crop_x}:{crop_y},scale={scale_w}:{scale_h},colorlevels=rimax=0.91:gimax=0.91:bimax=0.91"

    # 2. Extract audio and perform sample-accurate cross-fade in numpy
    # Duration is 10.0s. Fade duration is 0.5s. Looped duration is 9.5s.
    print("Step 2: Processing audio with sample-accurate numpy cross-fade...")
    raw_wav_in = os.path.join(temp_dir, 'audio_in.wav')
    raw_wav_out = os.path.join(temp_dir, 'audio_loop.wav')

    # Extract 10s audio as 16-bit PCM 48000Hz stereo
    run_command([
        ffmpeg, '-y', '-i', input_video, '-t', '10.0',
        '-vn', '-acodec', 'pcm_s16le', '-ar', '48000', '-ac', '2', raw_wav_in
    ], "Extracting source audio")

    # Read WAV with wave module
    with wave.open(raw_wav_in, 'rb') as wf:
        n_channels = wf.getnchannels()
        sampwidth = wf.getsampwidth()
        framerate = wf.getframerate()
        n_frames = wf.getnframes()
        raw_bytes = wf.readframes(n_frames)

    audio_samples = np.frombuffer(raw_bytes, dtype=np.int16).reshape(-1, n_channels).astype(np.float32)
    print(f"Source audio: {len(audio_samples)} frames, {framerate} Hz, {n_channels} ch")

    fade_duration = 0.5
    fade_frames = int(fade_duration * framerate) # 24000
    loop_duration = 9.5
    loop_frames = int(loop_duration * framerate) # 456000

    # Original timeline:
    # A = audio from 0.5s to 10.0s (samples fade_frames .. loop_frames + fade_frames)
    # B = audio from 0.0s to 0.5s (samples 0 .. fade_frames)
    # Result audio has length loop_frames (9.5s):
    # From 0 to loop_frames - fade_frames: A[0 : loop_frames - fade_frames]
    # From loop_frames - fade_frames to loop_frames: cross-fade A[end - fade_frames : end] into B[0 : fade_frames]
    part_a = audio_samples[fade_frames : loop_frames + fade_frames]
    part_b = audio_samples[0 : fade_frames]

    main_len = loop_frames - fade_frames
    result_audio = np.zeros((loop_frames, n_channels), dtype=np.float32)
    result_audio[:main_len] = part_a[:main_len]

    # Equal-power crossfade weights
    t = np.linspace(0, np.pi / 2, fade_frames)
    w_out = np.cos(t)[:, np.newaxis]
    w_in = np.sin(t)[:, np.newaxis]

    fade_a = part_a[main_len : main_len + fade_frames]
    fade_b = part_b[:fade_frames]
    result_audio[main_len : loop_frames] = fade_a * w_out + fade_b * w_in

    # Convert back to int16
    result_int16 = np.clip(result_audio, -32768, 32767).astype(np.int16)

    with wave.open(raw_wav_out, 'wb') as wf:
        wf.setnchannels(n_channels)
        wf.setsampwidth(sampwidth)
        wf.setframerate(framerate)
        wf.writeframes(result_int16.tobytes())
    print("Sample-accurate audio loop written successfully.")

    # 3. Create seamless video loop with ffmpeg xfade
    # Part 1: from 0.5s to 10.0s (duration 9.5s)
    # Part 2: from 0.0s to 0.5s (duration 0.5s)
    # xfade transition=fade:duration=0.5:offset=9.0
    print("Step 3: Rendering video cross-fade with xfade filter...")
    # Complex filter:
    # [0:v]trim=start=0.5:end=10.0,setpts=PTS-STARTPTS,crop=800:1000:560:70,scale=768:960,colorlevels=rimax=0.98:gimax=0.98:bimax=0.98[v1];
    # [0:v]trim=start=0.0:end=0.5,setpts=PTS-STARTPTS,crop=800:1000:560:70,scale=768:960,colorlevels=rimax=0.98:gimax=0.98:bimax=0.98[v2];
    # [v1][v2]xfade=transition=fade:duration=0.5:offset=9.0[v]
    filter_complex = (
        f"[0:v]trim=start=0.5:end=10.0,setpts=PTS-STARTPTS,{vf_base}[v1];"
        f"[0:v]trim=start=0.0:end=0.5,setpts=PTS-STARTPTS,{vf_base}[v2];"
        f"[v1][v2]xfade=transition=fade:duration=0.5:offset=9.0[v]"
    )

    # Export hero.mp4: H.264 yuv420p video (CRF 24, -preset slow) with AAC audio at 96 kbps and +faststart
    out_mp4 = os.path.join(hero_dir, 'hero.mp4')
    run_command([
        ffmpeg, '-y',
        '-i', input_video,
        '-i', raw_wav_out,
        '-filter_complex', filter_complex,
        '-map', '[v]',
        '-map', '1:a',
        '-c:v', 'libx264',
        '-pix_fmt', 'yuv420p',
        '-crf', '24',
        '-preset', 'slow',
        '-c:a', 'aac',
        '-b:a', '96k',
        '-movflags', '+faststart',
        out_mp4
    ], "Exporting hero.mp4")

    # Export hero.webm: VP9 video (CRF 36) with Opus audio at 80 kbps
    out_webm = os.path.join(hero_dir, 'hero.webm')
    run_command([
        ffmpeg, '-y',
        '-i', input_video,
        '-i', raw_wav_out,
        '-filter_complex', filter_complex,
        '-map', '[v]',
        '-map', '1:a',
        '-c:v', 'libvpx-vp9',
        '-pix_fmt', 'yuv420p',
        '-crf', '36',
        '-b:v', '0',
        '-c:a', 'libopus',
        '-b:a', '80k',
        out_webm
    ], "Exporting hero.webm")

    # 4. Generate portrait still and OG image
    # Professional head-and-shoulders ID card passport portrait (no hands/gestures)
    # Center is 958, top of head is 67. Crop: 328:400:794:42 at 0.15s (calm forward gaze)
    print("Step 4: Generating professional portrait still (portrait-bust.webp)...")
    temp_bust_png = os.path.join(temp_dir, 'portrait-bust.png')
    run_command([
        ffmpeg, '-y',
        '-ss', '00:00:00.150',
        '-i', input_video,
        '-vframes', '1',
        '-filter:v', 'crop=328:400:794:42,colorlevels=rimax=0.91:gimax=0.91:bimax=0.91',
        temp_bust_png
    ], "Extracting portrait frame to PNG")

    # Use Pillow to save high-DPI 256x312 portrait-bust.webp
    out_bust = os.path.join(public_dir, 'portrait-bust.webp')
    from PIL import Image
    with Image.open(temp_bust_png) as img:
        img_hd = img.resize((256, 312), Image.Resampling.LANCZOS)
        img_hd.save(out_bust, 'WEBP', quality=95)
    print(f"Saved {out_bust}")

    # Also export og.jpg at 1200x630
    print("Step 5: Generating og.jpg...")
    out_og = os.path.join(public_dir, 'og.jpg')
    temp_og_png = os.path.join(temp_dir, 'og.png')
    run_command([
        ffmpeg, '-y',
        '-ss', '00:00:02.500',
        '-i', input_video,
        '-vframes', '1',
        '-filter:v', 'crop=1200:630:360:50,colorlevels=rimax=0.98:gimax=0.98:bimax=0.98',
        temp_og_png
    ], "Extracting OG frame to PNG")
    with Image.open(temp_og_png) as img:
        img.convert('RGB').save(out_og, 'JPEG', quality=90)
    print(f"Saved {out_og}")

    print("\n✓ Hero assets built successfully!")
    print(f" - {out_mp4} ({os.path.getsize(out_mp4)} bytes)")
    print(f" - {out_webm} ({os.path.getsize(out_webm)} bytes)")
    print(f" - {out_bust} ({os.path.getsize(out_bust)} bytes)")
    print(f" - {out_og} ({os.path.getsize(out_og)} bytes)")

if __name__ == '__main__':
    main()
