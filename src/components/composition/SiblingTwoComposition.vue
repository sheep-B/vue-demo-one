<template>
  <div>
    输入要发送给兄弟组件1的消息:
    <input type="text" v-model="message">
    <button @click="sendMessage">发送给兄弟1</button>
    
    <div>
      接收到的消息: {{ props.receivedMessage }}
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  receivedMessage: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['send-message'])

const message = ref('')

const sendMessage = () => {
  if (message.value.trim()) {
    emit('send-message', message.value)
    message.value = ''
  }
}
</script>