<script setup lang="ts">
  import { computed } from 'vue'
  import { AuthChannelType } from '../api'
  import { useAuthStore } from '../model'

  const authStore = useAuthStore()

  const channelOptions = computed(() => {
    if (!authStore.session) return []

    return authStore.session.client_channels.map(channel => ({
      key: channel.name,
      label: channel.name,
      value: channel.type,
      channel,
    }))
  })

  const handleChannelTypeSelect = (channelType: AuthChannelType) => {
    authStore.setChannelType(channelType)
  }
</script>

<template>
  <a-select
    :value="authStore.channelType"
    class="channel-picker"
    size="large"
    :placeholder="$t('howToGetCode')"
    :options="channelOptions"
    @select="handleChannelTypeSelect"
  >
    <template #option="{ channel }">
      <a-space class="channel-picker__option" align="center" :size="8">
        <img :width="24" :src="channel.image_url" :alt="channel.name" />
        {{ channel.name }}
      </a-space>
    </template>
  </a-select>
</template>

<style lang="scss">
  .channel-picker {
    width: 100%;

    &__option {
      img {
        margin-top: 6px;
        display: inline-block;
      }
    }
  }
</style>
