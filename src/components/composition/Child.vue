<template>
  <div>
    <h4>孙子组件</h4>
    <div>收到祖父的消息: {{ messageFromGrandparent }}</div>
    
    <input v-model="messageToGrandparent" placeholder="输入发送给祖父的消息">
    <button @click="sendToGrandparent">发送给祖父</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  messageFromGrandparent: {
    type: String,
    default: ''
  }
})

const emit = defineEmits(['message-to-grandparent'])

const messageToGrandparent = ref('')

const sendToGrandparent = () => {
  emit('message-to-grandparent', messageToGrandparent.value)
  messageToGrandparent.value = ''
}
</script>