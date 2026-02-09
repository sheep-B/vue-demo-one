<template>
  <div>
    <h3>父组件</h3>
    
    <div>
      输入要传递给子组件的数据: 
      <input type="text" v-model="parentMessage">
      <button @click="sendToChild">传递给子组件</button>
    </div>
    
    <div>
      子组件传来的数据: {{ childMessage }}
    </div>
    
    <div>
      <h4>子组件</h4>
      <ChildComponent 
        :parent-message="sentMessage"
        @child-to-parent="handleChildMessage"
      />
    </div>
  </div>
</template>

<script>
import ChildComponent from './ChildComponent.vue'

export default {
  name: 'ParentComponent',
  components: {
    ChildComponent
  },
  data() {
    return {
      parentMessage: '',
      sentMessage: '',
      childMessage: '等待子组件传数据'
    }
  },
  methods: {
    sendToChild() {
      this.sentMessage = this.parentMessage
      this.parentMessage = ''
    },
    handleChildMessage(message) {
      this.childMessage = message
    }
  }
}
</script>