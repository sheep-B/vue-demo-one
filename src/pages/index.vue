<template>
  <div>
    <div>
      <h4>选项式API</h4>
      <p>
        <span>
          <router-link to="/optionsApi">计数器</router-link>
        </span>
      </p>
      <p>
        <span>
          <router-link to="/parent-child-options">父子组件</router-link>
        </span>
      </p>
      <p>特点：使用 data(), methods, computed 等选项</p>
    </div>

    <div class="api-section">
      <h4>组合式API</h4>
      <p>
        <span>
          <router-link to="/compositionApi">计数器</router-link>
        </span>
      </p>
      <p>
        <span>
          <router-link to="/parent-child-composition">父子组件</router-link>
        </span>
      </p>
      <p>特点：使用 setup(), ref(), computed() 等函数</p>
    </div>
  </div>
</template>

<script setup>

</script>

<style scoped>
h4 {
  color: green;
}
</style>