// next.config.ts

import { NextConfig } from 'next';

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
  // SOLUCIÓN AL BUG DE TURBOPACK (params es una Promise)
  experimental: {
    // Esta bandera le dice a Next.js que no use el compilador basado en Rust (Turbopack)
    // en desarrollo, lo que evita el bug de "params es una Promise".
    forceSwcTransforms: true, 
  }
};

export default nextConfig;