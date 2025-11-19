import { RemixStyle } from './types';

export const REMIX_STYLES: RemixStyle[] = [
  {
    id: 'cyberpunk',
    name: 'Cyberpunk Glitch',
    prompt: 'Transform this image into a high-tech cyberpunk aesthetic with neon lights, glitch artifacts, chromatic aberration, and a dark, rainy atmosphere.',
    description: 'Neon lights and digital distortion.',
    icon: 'zap',
    color: 'text-neon-cyan border-neon-cyan shadow-neon-cyan/50'
  },
  {
    id: 'vaporwave',
    name: 'Vaporwave Dream',
    prompt: 'Reimagine this image as a 1980s vaporwave album cover. Use pastel pinks and cyans, add greek statues, checkerboard floors, and a nostalgic lo-fi vhs quality.',
    description: '80s nostalgia, pastels, and VHS fuzz.',
    icon: 'sunset',
    color: 'text-neon-pink border-neon-pink shadow-neon-pink/50'
  },
  {
    id: 'origami',
    name: 'Paper Fold',
    prompt: 'Reconstruct this entire image as an intricate origami paper craft composition. Sharp folds, paper textures, and soft lighting.',
    description: 'Intricate folded paper art.',
    icon: 'file',
    color: 'text-white border-white shadow-white/50'
  },
  {
    id: 'melting',
    name: 'Melting Reality',
    prompt: 'Make the objects in this image look like they are melting into a surreal, liquid dreamscape inspired by Salvador Dali. Dripping textures and fluid forms.',
    description: 'Surreal fluid distortions.',
    icon: 'droplet',
    color: 'text-neon-purple border-neon-purple shadow-neon-purple/50'
  },
  {
    id: 'pixel',
    name: '16-Bit RPG',
    prompt: 'Convert this image into retro 16-bit pixel art style, like a SNES video game background. Vibrant colors and blocky details.',
    description: 'Retro video game aesthetic.',
    icon: 'grid',
    color: 'text-neon-lime border-neon-lime shadow-neon-lime/50'
  },
  {
    id: 'sketch',
    name: 'Blueprint',
    prompt: 'Turn this image into a technical architectural blueprint sketch. White lines on blue background, measurements, and grid lines.',
    description: 'Technical drawing style.',
    icon: 'pen-tool',
    color: 'text-blue-400 border-blue-400 shadow-blue-400/50'
  }
];

export const MAX_IMAGE_SIZE_MB = 4;
