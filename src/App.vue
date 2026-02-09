<template>
  <div id="app">
    <nav>
      <router-link to="/">首页</router-link> | 
      <router-link to="/optionsApi">选项式API</router-link> | 
      <router-link to="/compositionApi">组合式API</router-link> |
      <router-link to="/parent-child-options">选项式父子组件</router-link> |
      <router-link to="/parent-child-composition">组合式父子组件</router-link> |
      <router-link to="/sibling-options">选项式兄弟组件</router-link> |
      <router-link to="/sibling-composition">组合式兄弟组件</router-link> |
      <router-link to="/generations-options">选项式隔代通信</router-link> |
      <router-link to="/generations-composition">组合式隔代通信</router-link>
    </nav>
    <router-view></router-view>
  </div>
</template>

<script setup>
</script>

<style>
nav a.router-link-active {
  color: green;
}
nav{
  font-size: large;
}
</style>