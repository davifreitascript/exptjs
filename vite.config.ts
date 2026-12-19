import { seoBuild } from "./seo-build.ts"
import { readFileSync, readdirSync } from 'node:fs'
import mdx from "@mdx-js/rollup"
import slug from "rehype-slug"
import shiki from "@shikijs/rehype"
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [seoBuild(),{
    name: 'docs-search-source',
    resolveId(id) { if (id === 'virtual:articles') return '\0virtual:articles' },
    load(id) {
      if (id !== '\0virtual:articles') return
      const dir = new URL('./src/content/docs/', import.meta.url)
      const entries = readdirSync(dir).filter(name => name.endsWith('.mdx')).map(name => {
        const path = fileURLToPath(new URL(name,dir))
        this.addWatchFile(path)
        return [name,readFileSync(path,'utf8').replaceAll('\r','')]
      })
      return 'export default ' + JSON.stringify(Object.fromEntries(entries))
    }
  }, mdx({rehypePlugins:[slug,[shiki,{theme:'github-dark',colorReplacements:{'#6a737d':'#a9b5c2'}, langs:['js','jsx','bash']}]]}), react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
})
