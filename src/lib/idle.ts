const signals = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;

let gliding = false;

export const isTouch = () => window.matchMedia("(pointer: coarse)").matches;

export function setGliding(value: boolean) {
  gliding = value;
}

// Gulir halus bawaan browser berjalan terpisah dari JavaScript, jadi tetap lancar saat HP sedang sibuk.
export function glideTo(top: number) {
  gliding = true;
  const done = () => {
    clearTimeout(timer);
    window.removeEventListener("scrollend", done);
    gliding = false;
  };
  const timer = setTimeout(done, 2500);
  window.addEventListener("scrollend", done);
  window.scrollTo({ top, behavior: "smooth" });
}

// Menunda pekerjaan berat sampai gulir menuju bagian lain selesai.
export function whenCalm(work: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  const attempt = () => {
    if (gliding) timer = setTimeout(attempt, 120);
    else work();
  };
  // Jeda awal memberi kesempatan klik menu memulai gulir lebih dulu.
  timer = setTimeout(attempt, 60);
  return () => clearTimeout(timer);
}

// Menjalankan pekerjaan berat setelah pengunjung mulai berinteraksi dan browser senggang.
// Di layar sentuh tidak dijalankan: HP memuat tiap bagian saat didekati, supaya ketukan tidak tertahan.
export function whenIdle(work: () => void) {
  if (isTouch()) return () => {};
  let timer: ReturnType<typeof setTimeout>;
  let request = 0;
  let cancelCalm = () => {};
  const stopListening = () => signals.forEach((name) => window.removeEventListener(name, queue));
  const start = () => {
    cancelCalm = whenCalm(work);
  };
  function queue() {
    stopListening();
    timer = setTimeout(() => {
      // Safari belum mendukung requestIdleCallback.
      if ("requestIdleCallback" in window) request = requestIdleCallback(start, { timeout: 1000 });
      else start();
    }, 200);
  }
  signals.forEach((name) => window.addEventListener(name, queue, { passive: true }));
  return () => {
    stopListening();
    clearTimeout(timer);
    if (request) cancelIdleCallback(request);
    cancelCalm();
  };
}
