let supported = false;
try {
  const canvas = new OffscreenCanvas(1, 1);
  const context = canvas.getContext('webgl2', {
    failIfMajorPerformanceCaveat: true,
    powerPreference: 'high-performance',
  });
  const info = context?.getExtension('WEBGL_debug_renderer_info');
  const renderer = info ? context.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
  // img-fx shader linking can block the UI on the ANGLE D3D11 backend.
  if (context && !/Direct3D11|D3D11|SwiftShader|llvmpipe/i.test(renderer)) {
    context.clearColor(0, 0, 0, 1);
    context.clear(context.COLOR_BUFFER_BIT);
    const pixel = new Uint8Array(4);
    context.readPixels(0, 0, 1, 1, context.RGBA, context.UNSIGNED_BYTE, pixel);
    supported = pixel[3] === 255;
  }
} catch { /* The caller can display the still directly. */ }
postMessage(supported);
