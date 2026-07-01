import { transWebp, transWebpInHtml, transWebpStyle } from '~/utils/webp'

export default defineNuxtPlugin(() => ({
  provide: {
    transImg: transWebp,
    transHtmlImages: transWebpInHtml,
    transWebpStyle,
  },
}))
