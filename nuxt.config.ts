import { createRequire } from 'node:module'
import { fileURLToPath } from 'node:url'
import { prefixAssetUrls, transWebpInHtml } from './utils/webp.js'

const require = createRequire(import.meta.url)
const webpCssPlugin = require('./build/vite-webp-css-plugin.cjs')

// 静态资源 CDN 基址（bucket 根），沿用旧构建的推导：VUE_APP_PABULIC_PATH 去掉 resources/ 尾巴。
// 例：//v1.51cto.com/website-images-test/resources/ → //v1.51cto.com/website-images-test
// 未配置（如本地 nuxt dev）时为空串，资源走站点相对路径 /resources/...。
const assetCdnBase = (process.env.NUXT_PUBLIC_ASSET_CDN || process.env.VUE_APP_PABULIC_PATH || '')
  .replace(/resources\/?$/, '')
  .replace(/\/+$/, '')

// 上传脚本只同步 dist/resources/ 到 bucket（旧流程约定），因此所有 CDN 资源都收口到该目录：
// 源码中的 /assets/ 引用 → ${assetPrefix}/assets/（文件实际位于 public/resources/assets/）。
const assetPrefix = `${assetCdnBase}/resources`

const staticRoutes = [
  '/',
  '/about',
  '/ai-research',
  '/ai-talent',
  '/assessment',
  '/consulting',
  '/course',
  '/online-bootcamp',
  '/online-cases',
  '/online-course',
  '/online-operation',
  '/pro-certification',
  '/course/detail',
  '/courseCenter/course',
  '/courseCenter/job/detail',
  '/courseCenter/job/list',
  '/courseCenter/skill/detail',
  '/courseCenter/skill/list',
  '/courseCenter/topic/detail',
  '/courseCenter/topic/guideHot',
  '/courseCenter/topic/new',
  '/cases',
  ...Array.from({ length: 15 }, (_, index) => `/cases/${index + 1}`),
]

export default defineNuxtConfig({
  ssr: true,
  compatibilityDate: '2026-06-09',
  css: [
    '@fortawesome/fontawesome-free/css/all.min.css',
    '@fontsource/manrope/800.css',
    '~/assets/site.css',
  ],
  runtimeConfig: {
    public: {
      courseApiBase: process.env.NUXT_PUBLIC_COURSE_API_BASE || process.env.VUE_APP_BASE_API || '//b-api.51cto.com',
    },
  },
  experimental: {
    appManifest: false,
    // 关闭 payload 提取：站内数据要么构建期静态、要么运行时调课程 API，
    // 留着它会让客户端导航去拉 _payload.json，启用 CDN 后还有缓存过期陷阱。
    payloadExtraction: false,
  },
  hooks: {
    'pages:extend'(pages) {
      pages.unshift({
        name: 'course-detail-standalone',
        path: '/course/detail',
        file: fileURLToPath(new URL('./pages/course/detail.vue', import.meta.url)),
        meta: {
          layout: false,
        },
      })
    },
    'render:html'(html) {
      ;(['head', 'body', 'bodyAppend'] as const).forEach((key) => {
        html[key] = html[key].map((item) =>
          typeof item === 'string' ? prefixAssetUrls(transWebpInHtml(item), assetPrefix) : item,
        )
      })
    },
  },
  app: {
    // JS/CSS/字体落到 resources/npm/（旧 webpack 同款路径，被现有上传脚本覆盖），并从 CDN 引用
    buildAssetsDir: '/resources/npm/',
    cdnURL: assetCdnBase ? `${assetCdnBase}/` : '',
    head: {
      htmlAttrs: {
        lang: 'zh-CN',
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
    },
  },
  vite: {
    plugins: [webpCssPlugin({ assetBase: assetPrefix })],
  },
  nitro: {
    output: {
      publicDir: 'dist',
    },
    hooks: {
      // 最终兜底：render:html 之后 Nuxt 还会注入内联样式（如全局 site.css），
      // 在 HTML 写盘前对完整内容再过一遍 webp + CDN 前缀（两个转换均幂等）。
      'prerender:generate'(route) {
        if (route.fileName?.endsWith('.html') && typeof route.contents === 'string') {
          route.contents = prefixAssetUrls(transWebpInHtml(route.contents), assetPrefix)
        }
      },
    },
    prerender: {
      crawlLinks: true,
      ignore: [/^\/courseCenter\/.*\?/, /^\/course\/detail\?/],
      routes: staticRoutes,
    },
  },
  routeRules: Object.fromEntries(staticRoutes.map((route) => [route, { prerender: true }])),
})
