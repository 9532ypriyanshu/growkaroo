import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build, defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Restore omitted binaries before Vite resolves the CSS and preload URLs in a text-only checkout.
function restoreMissingFonts() {
  const dir = 'src/assets/fonts'
  const faces = (name: string) => {
    const css = readFileSync(join(dir, `${name}.css`), 'utf8')
    return [...css.matchAll(/@font-face\s*\{([^}]+?)src:\s*url\("([^"]+)"\)/g)]
      .map(([, descriptors, url]) => [descriptors.replace(/\s+/g, ''), url] as const)
  }
  const missing = faces('local').filter(([, url]) => !existsSync(join(dir, url)))
  if (!missing.length) return

  const backups = new Map([...faces('critical'), ...faces('supplemental')])
  for (const [face, url] of missing) {
    const bytes = Buffer.from(backups.get(face)?.split('base64,')[1] ?? '', 'base64')
    if (bytes.length < 48 || bytes.toString('ascii', 0, 4) !== 'wOF2' || bytes.readUInt32BE(8) !== bytes.length) {
      throw new Error(`Missing or invalid local font: ${url}`)
    }
    writeFileSync(join(dir, url), bytes)
  }
}

// Bundle the page renderer for Node only; never ship it with the browser bundle.
const staticPages: Plugin = {
  name: 'growkaroo-static-pages',
  apply: 'build',
  async writeBundle({ dir }) {
    if (!dir) return
    const outDir = join(process.cwd(), 'node_modules/.tmp/growkaroo-ssr')
    await build({
      configFile: false, publicDir: false, logLevel: 'error',
      build: {
        ssr: 'src/prerender.tsx', outDir, emptyOutDir: true,
        rollupOptions: { output: { entryFileNames: 'render.mjs' } },
      },
    })
    const { writePages } = await import(pathToFileURL(join(outDir, 'render.mjs')).href)
    writePages(dir)
  },
}

// https://vite.dev/config/
export default defineConfig(async ({ mode }) => {
  restoreMissingFonts()
  const plugins = [react(), tailwindcss(), staticPages];
  try {
    // @ts-ignore
    const m = await import('./.vite-source-tags.js');
    plugins.push(m.sourceTags());
  } catch {}

  const env = loadEnv(mode, process.cwd(), ['VITE_', 'NEXT_PUBLIC_']);
  const processEnvDefines: Record<string, string> = {};
  for (const [key, value] of Object.entries(env)) {
    processEnvDefines[`process.env.${key}`] = JSON.stringify(value);
  }

  return {
    plugins,
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            react: ['react', 'react-dom', 'react-router-dom'],
            motion: ['framer-motion'],
            three: ['three'],
          },
        },
      },
    },
    server: { host: true, allowedHosts: true as const },
    envPrefix: ['VITE_', 'NEXT_PUBLIC_'],
    define: processEnvDefines,
  };
})
