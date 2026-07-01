<script setup>
const props = defineProps({
  open: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'trial',
  },
})

const emit = defineEmits(['update:open'])

const form = reactive({
  name: '',
  phone: '',
  company: '',
  product: '',
  demand: '',
})
const dropdownOpen = ref(false)
const toast = ref('')

const productOptions = ['实战培训', '在线学习平台', '人才咨询', 'AI测评', '实战课程', '认证课程', 'AI智研会', '其他']

const copy = computed(() => {
  if (props.type === 'consult') {
    return ['预约咨询', '提交信息后，专属顾问将会在1个工作日内与您联系']
  }
  if (props.type === 'demo') {
    return ['预约演示', '提交信息后，专属顾问将会在1个工作日内与您联系']
  }
  if (props.type === 'material') {
    return ['领取资料', '提交信息后，我们将尽快为您发送相关资料']
  }
  return ['申请试用', '提交信息后，专属顾问将会在1个工作日内与您联系']
})

function close() {
  emit('update:open', false)
}

function showToast(message) {
  toast.value = message
  window.setTimeout(() => {
    toast.value = ''
  }, 2000)
}

function submit() {
  if (!form.name.trim()) return showToast('请输入您的姓名')
  if (!form.phone.trim()) return showToast('请输入手机号码')
  if (!/^1[3-9]\d{9}$/.test(form.phone.trim())) return showToast('请输入正确的11位手机号码')
  if (!form.company.trim()) return showToast('请输入公司名称')
  if (!form.product) return showToast('请选择您想咨询的产品')

  showToast(`感谢您的申请，${form.name.trim()}！我们将尽快与您联系。`)
  close()
}

watch(
  () => props.open,
  (open) => {
    if (!open) {
      window.setTimeout(() => {
        form.name = ''
        form.phone = ''
        form.company = ''
        form.product = ''
        form.demand = ''
        dropdownOpen.value = false
      }, 350)
    }
  },
)

watch(
  () => form.phone,
  (value) => {
    const clean = value.replace(/[^\d]/g, '')
    if (clean !== value) form.phone = clean
  },
)
</script>

<template>
  <div class="trial-overlay" :class="{ open }" @click.self="close">
    <div class="trial-dialog">
      <button class="trial-close" type="button" @click="close"><i class="fas fa-times"></i></button>
      <div class="trial-hd">
        <h3>{{ copy[0] }}</h3>
        <p>{{ copy[1] }}</p>
      </div>
      <div class="trial-bd">
        <div class="trial-field">
          <div class="trial-input">
            <input v-model="form.name" type="text" placeholder="请输入您的姓名" maxlength="10">
          </div>
        </div>
        <div class="trial-field">
          <div class="trial-input">
            <input v-model="form.phone" type="tel" placeholder="请输入手机号码" maxlength="11">
          </div>
        </div>
        <div class="trial-field">
          <div class="trial-input">
            <input v-model="form.company" type="text" placeholder="请输入公司名称" maxlength="20">
          </div>
        </div>
        <div class="trial-field">
          <div class="trial-input custom-select-wrap" :class="{ open: dropdownOpen }" @click.stop="dropdownOpen = !dropdownOpen">
            <div class="custom-select-val" :style="{ color: form.product ? 'var(--ink)' : '#b0bcca' }">
              {{ form.product || '选择您想咨询的产品' }}
            </div>
            <i class="fas fa-chevron-down select-arrow"></i>
            <div class="custom-select-dropdown">
              <div
                v-for="option in productOptions"
                :key="option"
                class="custom-select-option"
                :data-value="option"
                @click.stop="form.product = option; dropdownOpen = false"
              >
                {{ option }}
              </div>
            </div>
          </div>
        </div>
        <div class="trial-field">
          <div class="trial-input textarea-input">
            <textarea v-model="form.demand" rows="3" placeholder="请简单描述您的需求" maxlength="100"></textarea>
          </div>
        </div>
        <button class="trial-submit" type="button" @click="submit">
          <i class="fas fa-paper-plane"></i> 立即提交
        </button>
      </div>
    </div>
    <div v-if="toast" class="toast-message show">{{ toast }}</div>
  </div>
</template>
