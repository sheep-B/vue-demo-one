<template>
  <div>
    <h3>选项式API:兄弟组件通信</h3>
    
    <div>
      <h4>兄弟组件1</h4>
      <SiblingOne @send-message="handleSibling1Message" :received-message="sibling2Message" />
    </div>
    
    <div>
      <h4>兄弟组件2</h4>
      <SiblingTwo @send-message="handleSibling2Message" :received-message="sibling1Message" />
    </div>
  </div>
</template>

<script>
import SiblingOne from './SiblingOne.vue'
import SiblingTwo from './SiblingTwo.vue'

export default {
  name: 'ParentSiblingOptions',
  components: {
    SiblingOne,
    SiblingTwo
  },
  data() {
    return {
      sibling1Message: '',
      sibling2Message: ''
    }
  },
  methods: {
    handleSibling1Message(message) {
      this.sibling1Message = message
    },
    handleSibling2Message(message) {
      this.sibling2Message = message
    }
  }
}
</script>