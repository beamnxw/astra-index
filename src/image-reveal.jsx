import React from 'react';
import { createRoot } from 'react-dom/client';
const { ImageGeneration } = await import('img-fx');

const colors = ['#121923', '#1e2c39', '#3d5967', '#64838b', '#a3735e', '#d9a183', '#f0c8a8'];

export function mountImageReveal(host, image, { onVisible, onError }) {
  const root = createRoot(host, { onUncaughtError: onError });

  root.render(
    <ImageGeneration
      preset="pixels-organic"
      theme="dark"
      cardBg="#121923"
      colors={colors}
      images={[image]}
      autoReveal
      pixelScale={0.62}
      revealInitialDelay={0.18}
      revealDelayRange={[8, 8]}
      revealHoldMs={3000}
      onCycle={({ phase }) => {
        if (phase === 'visible') onVisible();
      }}
      style={{ width: '100%', height: '100%' }}
    >
      <div style={{ width: '100%', height: '100%' }} />
    </ImageGeneration>,
  );

  return () => root.unmount();
}
