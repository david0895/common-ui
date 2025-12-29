import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import { resolve } from 'path';

export default defineConfig({
    plugins: [
        react(),
        dts({ include: ['lib'] })
    ],
    build: {
        lib: {
            entry: resolve(__dirname, 'lib/index.ts'),
            name: 'SharedUI',
            fileName: 'shared-ui',
        },
        rollupOptions: {
            external: ['react', 'react-dom', '@mui/material', '@emotion/react', '@emotion/styled'],
            output: {
                globals: {
                    react: 'React',
                    'react-dom': 'ReactDOM',
                    '@mui/material': 'MaterialUI',
                    '@emotion/react': 'EmotionReact',
                    '@emotion/styled': 'EmotionStyled'
                },
            },
        },
    },
});
