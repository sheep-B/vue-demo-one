<template>
  <div>
    输入要发送给兄弟组件1的消息:
    <input type="text" v-model="message">
    <button @click="sendMessage">发送给兄弟1</button>
    
    <div>
      接收到的消息: {{ receivedMessage }}
    </div>
  </div>
</template>

<script>
export default {
  name: 'SiblingTwo',
  props: {
    receivedMessage: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      message: ''
    }
  },
  methods: {
    sendMessage() {
      if (this.message.trim()) {
        this.$emit('send-message', this.message)
        this.message = ''
      }
    }
  }
}
</script>