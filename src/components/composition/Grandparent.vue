<template>
  <div>
    <h2>祖父组件</h2>
    <input v-model="messageToChild" placeholder="输入发送给孙子的消息">
    <button @click="sendToChild">发送给孙子</button>
    
    <div>收到孙子的消息: {{ messageFromChild }}</div>
    
    <Parent 
      :grandparent-message="messageToChild"
      @child-message="receiveFromChild"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Parent from './Parent.vue'

const messageToChild = ref('')
const messageFromChild = ref('')

const sendToChild = () => {
  // 数据通过props传递
}

const receiveFromChild = (message) => {
  messageFromChild.value = message
}
</script>