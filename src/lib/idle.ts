const signals = ["pointermove", "pointerdown", "touchstart", "wheel", "keydown", "scroll"] as const;

// Menjalankan pekerjaan berat setelah pengunjung mulai berinteraksi dan browser senggang,
// supaya tampilan pertama di HP tidak ikut menunggu.
export function whenIdle(work: () => void) {
  let timer: ReturnType<typeof setTimeout>;
  let request = 0;
  const stopListening = () => signals.forEach((name) => window.removeEventListener(name, queue));
  function queue() {
    stopListening();
    timer = setTimeout(() => {
      // Safari belum mendukung requestIdleCallback.
      if ("requestIdleCallback" in window) request = requestIdleCallback(work, { timeout: 1000 });
      else work();
    }, 200);
  }
  signals.forEach((name) => window.addEventListener(name, queue, { passive: true }));
  return () => {
    stopListening();
    clearTimeout(timer);
    if (request) cancelIdleCallback(request);
  };
}
