/**
 * Lightweight shared playback state for 3D Cinematic Story Events so the
 * Three.js CameraRig and the HTML CinematicDirectorHUD stay 100% in sync
 * at 60fps without triggering excessive React re-renders.
 */
interface CinematicPlaybackState {
  progress: number; // 0.0 to 1.0
  isPlaying: boolean;
}

export const cinematicPlayback: CinematicPlaybackState = {
  progress: 0,
  isPlaying: true,
};

export function resetCinematicPlayback() {
  cinematicPlayback.progress = 0;
  cinematicPlayback.isPlaying = true;
}

