import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

/**
 * Inlines the built entry CSS into index.html (eliminating the render-blocking
 * stylesheet round trip) and adds a high-priority preload hint for the LCP hero image.
 */
function criticalAssetsPlugin(): Plugin {
  return {
    name: 'critical-assets',
    enforce: 'post',
    apply: 'build',
    transformIndexHtml(html, ctx) {
      const bundle = ctx.bundle;
      if (!bundle) return html;

      let result = html;

      // 1. Preload hashed hero LCP image so it fetches in parallel with JS
      const heroAsset = Object.keys(bundle).find((key) =>
        key.includes('reference_hero_worship') && key.endsWith('.jpg')
      );
      if (heroAsset) {
        const preloadTag = `    <link rel="preload" as="image" href="/${heroAsset}" fetchpriority="high" />\n`;
        result = result.replace('</head>', `${preloadTag}  </head>`);
      }

      // 2. Inline the small purged entry stylesheet to remove render-blocking CSS
      result = result.replace(
        /<link\s+[^>]*rel="stylesheet"[^>]*href="\/(assets\/[^"]+\.css)"[^>]*\/?>/g,
        (match, fileName: string) => {
          const chunk = bundle[fileName];
          if (chunk && chunk.type === 'asset') {
            const css =
              typeof chunk.source === 'string'
                ? chunk.source
                : new TextDecoder().decode(chunk.source);
            return `<style>${css}</style>`;
          }
          return match;
        }
      );

      return result;
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), criticalAssetsPlugin()],
    resolve: {
      alias: {
        '@': path.resolve('.'),
      },
    },
    server: {
      proxy: { '/api': 'http://127.0.0.1:8000' },
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
