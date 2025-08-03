import React from 'react';
import Particles from 'react-tsparticles';
import { loadConfettiPreset } from 'tsparticles-preset-confetti';
import { loadSlim } from 'tsparticles-slim';

export default function Background() {
  const initParticles = async (engine) => {
    await loadConfettiPreset(engine);
    await loadSlim(engine);
  };

  return (
    <Particles
      init={initParticles}
      options={{
        fullScreen: { enable: true, zIndex: -1 },
        preset: "confetti",
        particles: {
          number: { value: 20 },
          shape: {
            type: "char",
            character: {
              value: "💖",
              font: "Verdana",
              weight: "400",
            },
          },
          size: { value: 16 },
          move: { enable: true, speed: 1 },
          opacity: { value: 0.8 },
        },
      }}
    />
  );
}
