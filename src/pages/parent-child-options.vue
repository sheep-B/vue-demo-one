<template>
  <div class="parent-child-demo">
    <h3>选项式API:父子组件</h3>
    <div class="demo-section">
      <ParentComponent />
    </div>
  </div>
</template>

<script>
import ParentComponent from '@/components/options/ParentComponent.vue'

export default {
  name: 'ParentChildOptions',
  components: {
    ParentComponent
  }
}
</script>

<style scoped>
.parent-child-demo {
  padding: 20px;
}
</style>