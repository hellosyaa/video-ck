"""Generate public/test-audio.wav: a 5 s track timed to src/TestVideo.tsx.

Original synthesised sound, standard library only. Run: python3 scripts/make-test-audio.py
"""
import math
import random
import struct
import wave
from pathlib import Path

RATE = 44100
FPS = 30
SECONDS = 5
OUT = Path(__file__).resolve().parent.parent / "public" / "test-audio.wav"

random.seed(1)
mix = [0.0] * (RATE * SECONDS)


def add(start_frame, seconds, sample):
    """Mix sample(t) into the track, starting at a video frame."""
    first = int(start_frame / FPS * RATE)
    for n in range(int(seconds * RATE)):
        if first + n >= len(mix):
            break
        mix[first + n] += sample(n / RATE)


def tone(freq, gain, decay):
    def sample(t):
        envelope = min(1, t / 0.005) * math.exp(-t * decay)
        wave_sum = math.sin(math.tau * freq * t) + 0.3 * math.sin(math.tau * 2 * freq * t)
        return gain * envelope * wave_sum

    return sample


def whoosh(seconds, gain):
    low = 0.0

    def sample(t):
        nonlocal low
        shape = math.sin(math.pi * t / seconds) ** 2
        low += (0.03 + 0.25 * shape) * (random.uniform(-1, 1) - low)
        return gain * shape * low

    return sample


# Three bars sweep across (start 5 frames apart, 35 frames each)
for i in range(3):
    add(i * 5, 35 / FPS, whoosh(35 / FPS, 0.35))

# One note per title letter (start at frame 20, 3 frames apart)
for i, freq in enumerate([261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25]):
    add(20 + i * 3, 0.9, tone(freq, 0.16, 6))

# Chord and bass land when the underline finishes (frame 60)
for freq in (130.81, 261.63, 329.63, 392.0, 523.25):
    add(60, 3, tone(freq, 0.13, 1.1))

# Soft beat until the fade-out
for frame in range(60, 135, 15):
    add(frame, 0.3, lambda t: 0.4 * math.exp(-t * 18) * math.sin(math.tau * (50 * t - 4 * math.exp(-t * 25))))

# Fade with the picture: last 15 frames
fade = int(15 / FPS * RATE)
for n in range(fade):
    mix[-1 - n] *= n / fade

peak = max(abs(s) for s in mix)
with wave.open(str(OUT), "wb") as f:
    f.setnchannels(1)
    f.setsampwidth(2)
    f.setframerate(RATE)
    f.writeframes(b"".join(struct.pack("<h", int(s / peak * 0.7 * 32767)) for s in mix))
print(f"Wrote {OUT}")
