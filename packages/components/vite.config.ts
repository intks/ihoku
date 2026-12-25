import { readFileSync } from 'fs'

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import dts from 'vite-plugin-dts'

const packageJson = JSON.parse(readFileSync('./package.json', { encoding: 'utf-8' }))

const externalPackages = [
  'react',
  'react-dom',
  'react/jsx-runtime',
  ...Object.keys(packageJson?.dependencies || {}),
  ...Object.keys(packageJson?.peerDependencies || {}),
]

export default defineConfig(({ command }) => {
  const isLibrary = command === 'build'

  if (isLibrary) {
    return {
      plugins: [
        react(),
        dts({
          outDir: 'dist',
          include: ['src'],
          exclude: [
            'src/**/*.test.ts',
            'src/**/*.test.tsx',
            'src/apiClient.ts',
            'src/upload.tsx',
            'src/ActionPopover.tsx',
            'src/WebUiProvider.tsx',
          ],
          tsconfigPath: './tsconfig.build.json',
        }),
      ],
      build: {
        lib: {
          entry: 'src/index.ts',
          formats: ['es'],
          fileName: () => 'index.mjs',
        },
        rollupOptions: {
          external: (id) =>
            externalPackages.some((pkg) => id === pkg || id.startsWith(`${pkg}/`)),
          output: {
            preserveModules: true,
            preserveModulesRoot: 'src',
            entryFileNames: ({ name }) => `${name}.${name.endsWith('index') ? 'mjs' : 'js'}`,
          },
        },
        copyPublicDir: false,
      },
    }
  }

  return {
    plugins: [react()],
  }
})
