(function exposeMuseumRuntime(globalObject) {
  const DEFAULT_MAX_PIXEL_RATIO = 2;

  function resolvePixelRatio(maxPixelRatio) {
    const devicePixelRatio = Number.isFinite(globalObject.devicePixelRatio)
      ? globalObject.devicePixelRatio
      : 1;
    return Math.min(Math.max(devicePixelRatio, 1), maxPixelRatio);
  }

  /**
   * Shared lifecycle for every Yunshang Douzhou exhibit.
   *
   * This classic-script entry point mirrors museum-runtime.js so exhibit pages
   * can also run when opened directly from file:// in browsers that block
   * module imports from a null origin.
   */
  function createMuseumRuntime({
    renderer,
    camera,
    controls,
    container = renderer?.domElement?.parentElement,
    maxPixelRatio = DEFAULT_MAX_PIXEL_RATIO,
    onResize,
  } = {}) {
    if (!renderer || !camera) {
      throw new Error('createMuseumRuntime requires a renderer and camera.');
    }

    let frameCallback = null;
    let frameRequest = 0;
    let running = false;
    let disposed = false;
    let lastViewport = null;

    function getViewport() {
      const bounds = container?.getBoundingClientRect?.();
      const width = Math.max(1, Math.round(bounds?.width || globalObject.innerWidth || 1));
      const height = Math.max(1, Math.round(bounds?.height || globalObject.innerHeight || 1));
      return { width, height, pixelRatio: resolvePixelRatio(maxPixelRatio) };
    }

    function resize() {
      if (disposed) return;

      const viewport = getViewport();
      lastViewport = viewport;
      camera.aspect = viewport.width / viewport.height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(viewport.pixelRatio);
      renderer.setSize(viewport.width, viewport.height, false);
      onResize?.(viewport);
    }

    function schedule(callback = frameCallback) {
      if (disposed || !callback) return;

      frameCallback = callback;
      running = true;

      if (globalObject.document.hidden || frameRequest) return;

      frameRequest = globalObject.requestAnimationFrame(() => {
        frameRequest = 0;
        if (disposed || !running || globalObject.document.hidden) return;
        callback();
      });
    }

    function start(callback) {
      frameCallback = callback;
      schedule(callback);
    }

    function stop() {
      running = false;
      if (frameRequest) {
        globalObject.cancelAnimationFrame(frameRequest);
        frameRequest = 0;
      }
    }

    function handleVisibilityChange() {
      if (!globalObject.document.hidden && running && frameCallback) {
        schedule(frameCallback);
      }
    }

    function dispose() {
      if (disposed) return;
      disposed = true;
      stop();
      globalObject.removeEventListener('resize', resize);
      globalObject.document.removeEventListener('visibilitychange', handleVisibilityChange);
      controls?.dispose?.();
      renderer.dispose?.();
    }

    globalObject.addEventListener('resize', resize, { passive: true });
    globalObject.document.addEventListener('visibilitychange', handleVisibilityChange);
    resize();

    return {
      schedule,
      start,
      stop,
      resize,
      dispose,
      getViewport: () => lastViewport || getViewport(),
    };
  }

  globalObject.createMuseumRuntime = createMuseumRuntime;
}(window));
