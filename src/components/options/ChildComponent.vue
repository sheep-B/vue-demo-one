<template>
  <div>
    从父组件接收的数据: {{ message }}
    
    <div>
      输入要传递给父组件的数据: 
      <input type="text" v-model="childMessage">
      <button @click="sendToParent">发送给父组件</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ChildComponent',
  props: {
    parentMessage: {
      type: String,
      default: ''
    }
  },
  data() {
    return {
      childMessage: '',
      message: ''
    }
  },
  watch: {
    parentMessage(newVal) {
      this.message = newVal
    }
  },
  methods: {
    sendToParent() {
      if (this.childMessage.trim()) {
        this.$emit('child-to-parent', this.childMessage)
        this.childMessage = ''
      }
    }
  },
  mounted() {
    this.message = this.parentMessage
  }
}
</script>