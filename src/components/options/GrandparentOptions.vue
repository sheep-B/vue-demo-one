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

<script>
import Parent from './Parent.vue'

export default {
  name: 'Grandparent',
  components: {
    Parent
  },
  data() {
    return {
      messageToChild: '',
      messageFromChild: ''
    }
  },
  methods: {
    sendToChild() {
      // 数据通过props传递
    },
    receiveFromChild(message) {
      this.messageFromChild = message
    }
  }
}
</script>