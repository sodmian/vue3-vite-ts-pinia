<template>
  <a-layout class="layout">
    <router-view />
  </a-layout>
</template>

<style lang="scss">
  @import '@/app/styles';

  .layout {
    max-width: 1440px;
    margin: 0 auto;
    background-color: initial;
  }
</style>
