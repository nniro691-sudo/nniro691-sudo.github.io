<script setup>
function scrollTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <aside class="side" id="site-side">
    <div class="advisor" title="专属顾问">
      <img src="/assets/common/advisor.png" alt="顾问">
    </div>
    <button class="side-item" type="button" data-side-action="phone">
      <i class="fas fa-phone"></i><span>电话咨询</span>
    </button>
    <div class="side-divider"></div>
    <button class="side-item" type="button" data-side-action="wechat">
      <i class="fab fa-weixin"></i><span>微信咨询</span>
    </button>
    <div class="side-divider"></div>
    <button class="side-item side-cta" type="button" data-type="demo">
      <i class="far fa-calendar-check"></i><span>预约演示</span>
    </button>
    <div class="side-divider"></div>
    <button class="side-item side-cta" type="button" data-type="material">
      <i class="far fa-file-lines"></i><span>领取资料</span>
    </button>
    <button class="side-top" type="button" title="回到顶部" @click="scrollTop">
      <i class="fas fa-arrow-up"></i>
    </button>
  </aside>
</template>
