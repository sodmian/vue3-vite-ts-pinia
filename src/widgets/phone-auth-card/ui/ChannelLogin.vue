<script setup lang="ts">
  import { ArrowLeftOutlined } from '@ant-design/icons-vue'
  import {
    ChannelAuthLink,
    ChannelAuthStatusButton,
    useAuthStore,
  } from '@/features/phone-auth'

  const authStore = useAuthStore()

  const handleChangeAuthStep = () => {
    authStore.setStep('codeInput')
  }
</script>

<template>
  <div class="channel-login">
    <a-button
      class="channel-login__back-button"
      type="link"
      size="large"
      @click="handleChangeAuthStep"
    >
      <ArrowLeftOutlined />
    </a-button>
    <img
      class="channel-login__logo"
      :src="authStore.getSelectedChannel?.image_url"
      :alt="authStore.getSelectedChannel?.name"
    />
    <a-typography-title :level="2">
      {{ authStore.getSelectedChannel?.name }}
    </a-typography-title>
    <a-typography-text type="secondary">
      {{ authStore.getSelectedChannel?.description }}
    </a-typography-text>
    <a-space
      class="channel-login__buttons-container"
      direction="vertical"
      :size="12"
    >
      <ChannelAuthLink />
      <ChannelAuthStatusButton />
    </a-space>
  </div>
</template>

<style scoped lang="scss">
  .channel-login {
    position: relative;
    text-align: center;

    &__logo {
      max-width: 120px;
    }

    &__back-button {
      position: absolute;
      top: -20px;
      left: -20px;
      color: #9e9e9e;
    }

    &__buttons-container {
      width: 100%;
      margin-top: 60px;
    }
  }
</style>
