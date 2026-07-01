# athea-website-node

51CTO 企业学院官网重构分支。

## 技术栈

- Vue 3
- Nuxt
- SSG / 预渲染为主

## 常用命令

```bash
npm run dev
npm run build:dev      # 开发环境构建（.env.dev）
npm run build:stage    # 测试环境构建（.env.stage）
npm run build:testing  # 测试环境构建（.env.testing）
npm run build:prod     # 生产环境构建（.env.production）
npm run preview
```

静态产物输出到 `dist/`（与旧 Vue CLI 流程一致，CI 打包路径无需调整）。

注意：SSG 模式下 `runtimeConfig.public`（API 地址等）在构建期烘焙进产物，
容器运行时修改环境变量不生效，切换环境必须用对应的 build:xxx 重新构建。

## 静态资源 CDN

产物布局与旧 Vue CLI 流程完全一致，**CDN 上传脚本无需任何改动**（仍然只同步 `dist/resources/`）：

- JS/CSS/字体 → `dist/resources/npm/`（对应旧 webpack 的 assetsDir）
- 图片/视频等 → `dist/resources/assets/`（源文件位于 `public/resources/assets/`）
- HTML → dist 根目录，只进 nginx 镜像，不上 CDN

构建时所有资源引用会改写为 CDN 绝对地址，基址取自 `.env.*` 的 `VUE_APP_PABULIC_PATH`
去掉 `resources/` 尾巴（与旧构建同款推导），例如测试环境：
`//v1.51cto.com/website-images-test/resources/assets/xx.png?x-oss-process=image/format,webp`。

源代码中引用图片仍写 `/assets/...`，构建期自动改写；本地 `nuxt dev` 无 CDN 变量，
自动落到站点相对路径 `/resources/assets/...`。图片 webp 压缩依赖 OSS 的
`x-oss-process` 参数，必须从 CDN 域名提供才生效。
