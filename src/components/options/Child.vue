<template>
  <div>
    <h4>孙子组件</h4>
    <div>收到祖父的消息: {{ messageFromGrandparent }}</div>
    
    <input v-model="messageToGrandparent" placeholder="输入发送给祖父的消息">
    <button @click="sendToGrandparent">发送给祖父</button>
  </div>
</template>

<script>
export default {
  name: 'Child',
  props: {
    messageFromGrandparent: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      messageToGrandparent: ''
    }
  },
  methods: {
    sendToGrandparent() {
      this.$emit('message-to-grandparent', this.messageToGrandparent)
      this.messageToGrandparent = ''
    }
  }
}
</script>