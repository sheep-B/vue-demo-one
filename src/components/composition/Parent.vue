<template>
  <div>
    <h3>父组件（中间层）</h3>
    <Child 
      :message-from-grandparent="grandparentMessage"
      @message-to-grandparent="$emit('child-message', $event)"
    />
  </div>
</template>

<script setup>
import Child from './Child.vue'

defineProps({
  grandparentMessage: {
    type: String,
    default: ''
  }
})

defineEmits(['child-message'])
</script>