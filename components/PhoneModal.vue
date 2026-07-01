<script setup>
defineProps({
  open: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:open'])
const copied = ref(false)

function close() {
  emit('update:open', false)
}

async function copyPhone() {
  try {
    await navigator.clipboard.writeText('400-101-1651')
    copied.value = true
    window.setTimeout(() => {
      copied.value = false
    }, 2000)
  } catch {
    window.alert('复制失败，请手动记录：400-101-1651')
  }
}
</script>

<template>
  <div class="phone-overlay" :class="{ open }" @click.self="close">
    <div class="phone-dialog">
      <button class="phone-close" type="button" @click="close"><i class="fas fa-times"></i></button>
      <div class="phone-hd">
        <div class="phone-icon"><i class="fas fa-phone-alt"></i></div>
        <h3>电话咨询</h3>
        <p>欢迎致电，我们将竭诚为您服务</p>
      </div>
      <div class="phone-bd">
        <div class="phone-number">
          <i class="fas fa-phone-alt"></i>
          <span>400-101-1651</span>
        </div>
        <p class="phone-tip">周一至周五 10:00-19:00</p>
        <button class="phone-copy-btn" :class="{ copied }" type="button" @click="copyPhone">
          <i :class="copied ? 'fas fa-check' : 'far fa-copy'"></i>
          {{ copied ? '已复制' : '复制号码' }}
        </button>
      </div>
    </div>
  </div>
</template>
