<template>
  <div>
    <h3>父组件 (组合式API)</h3>
    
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
      <ChildComposition 
        :parent-message="sentMessage"
        @child-to-parent="handleChildMessage"
      />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ChildComposition from './ChildComposition.vue'

const parentMessage = ref('')
const sentMessage = ref('')
const childMessage = ref('等待子组件传数据')

const sendToChild = () => {
  if (parentMessage.value.trim()) {
    sentMessage.value = parentMessage.value
    parentMessage.value = ''
  }
}

const handleChildMessage = (message) => {
  childMessage.value = message
}
</script>