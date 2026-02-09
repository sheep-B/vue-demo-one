<template>
  <div>
    从父组件接收的数据: {{ props.parentMessage }}
    
    <div>
      输入要传递给父组件的数据: 
      <input type="text" v-model="childMessage">
      <button @click="sendToParent">发送给父组件</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  parentMessage: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['child-to-parent'])

const childMessage = ref('')

const sendToParent = () => {
  if (childMessage.value.trim()) {
    emit('child-to-parent', childMessage.value)
    childMessage.value = ''
  }
}
</script>