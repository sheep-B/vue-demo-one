<template>
  <div>
    <h3>组合式API:兄弟组件通信</h3>
    
    <div>
      <h4>兄弟组件1</h4>
      <SiblingOneComposition @send-message="handleSibling1Message" :received-message="sibling2Message" />
    </div>
    
    <div>
      <h4>兄弟组件2</h4>
      <SiblingTwoComposition @send-message="handleSibling2Message" :received-message="sibling1Message" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import SiblingOneComposition from './SiblingOneComposition.vue'
import SiblingTwoComposition from './SiblingTwoComposition.vue'

const sibling1Message = ref('')
const sibling2Message = ref('')

const handleSibling1Message = (message) => {
  sibling1Message.value = message
}

const handleSibling2Message = (message) => {
  sibling2Message.value = message
}
</script>