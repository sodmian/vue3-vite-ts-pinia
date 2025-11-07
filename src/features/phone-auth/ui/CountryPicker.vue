<script setup lang="ts">
  import { ref, computed } from 'vue'
  import { SearchOutlined } from '@ant-design/icons-vue'
  import { countryPhoneCodes, CountryPhoneCode, Iso2 } from '@/entities/country'
  import { useAuthStore } from '../model'

  const authStore = useAuthStore()

  const countrySearchQuery = ref('')

  const countryCodeOptions = computed(() => {
    const query = `(^|\\()${countrySearchQuery.value.trim()}`
    const regex = new RegExp(query, 'i')

    return (countryPhoneCodes as CountryPhoneCode[])
      .filter(({ name }) => (query ? regex.test(name) : true))
      .map(country => ({
        key: country.iso2,
        label: country.name,
        value: country.iso2,
        country,
      }))
  })

  const countryIconClass = computed(() => {
    return (iso2: Iso2) => {
      return `country-picker__option-icon fi fi-${iso2}`.toLowerCase()
    }
  })

  const handleCountryCodeSelect = (iso2: Iso2) => {
    authStore.setCountryCode(iso2)
  }
</script>

<template>
  <a-select
    :value="authStore.countryCode"
    class="country-picker"
    size="large"
    :placeholder="$t('country')"
    :options="countryCodeOptions"
    @select="handleCountryCodeSelect"
  >
    <template #option="{ country }">
      <a-flex class="country-picker__option" align="center" :gap="8">
        <i :class="countryIconClass(country.iso2)" />
        <a-typography-text ellipsis :content="country.name" />
        <a-typography-text class="country-picker__option-code" strong>
          {{ country.cc }}
        </a-typography-text>
      </a-flex>
    </template>

    <template #dropdownRender="{ menuNode: menu }">
      <a-space class="country-picker__dropdown" direction="vertical" :size="24">
        <div class="country-picker__search-container">
          <a-input
            v-model:value="countrySearchQuery"
            class="country-picker__search-input"
            :placeholder="$t('search')"
          >
            <template #prefix>
              <SearchOutlined class="country-picker__search-icon" />
            </template>
          </a-input>
        </div>
        <component :is="menu" />
      </a-space>
    </template>
  </a-select>
</template>

<style lang="scss">
  .country-picker {
    width: 100%;

    &__option {
      padding: 4px;

      &-icon {
        flex-shrink: 0;
      }

      &-code {
        margin-left: auto;
      }
    }

    &__dropdown {
      width: 100%;
      margin-top: 12px;
    }

    &__search-container {
      margin: 0 14px;
    }

    &__search-input {
      width: 100%;

      &,
      & > input {
        background-color: #f8f8f8;
      }
    }

    &__search-icon {
      color: #666666;
    }
  }
</style>
