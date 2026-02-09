<template>
  <div>
    <h3>父组件（中间层）</h3>
    <Child 
      :message-from-grandparent="grandparentMessage"
      @message-to-grandparent="$emit('child-message', $event)"
    />
  </div>
</template>

<script>
import Child from './Child.vue'

export default {
  name: 'Parent',
  components: {
    Child
  },
  props: {
    grandparentMessage: {
      type: String,
      default: ''
    }
  },
  emits: ['child-message']
}
</script>