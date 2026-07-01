<script setup>
defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:open'])

function close() {
  emit('update:open', false)
}
</script>

<template>
  <div class="wechat-overlay" :class="{ open }" @click.self="close">
    <div class="wechat-dialog">
      <button class="wechat-close" type="button" @click="close"><i class="fas fa-times"></i></button>
      <div class="wechat-hd">
        <div class="wechat-icon"><i class="fab fa-weixin"></i></div>
        <h3>微信咨询</h3>
        <p>扫一扫添加专属顾问微信</p>
      </div>
      <div class="wechat-bd">
        <div class="wechat-qr">
          <img src="/assets/common/weixin_qr.png" alt="微信二维码">
        </div>
        <p class="wechat-tip">扫描二维码，获取专业服务</p>
      </div>
    </div>
  </div>
</template>
