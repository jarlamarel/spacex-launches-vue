<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import LaunchList from './components/LaunchList.vue'

const { locale } = useI18n()
</script>

<template>
  <div class="min-h-screen bg-gray-100">
    <div class="flex justify-end p-4">
      <select v-model="locale" class="px-2 py-1 rounded border border-gray-300">
        <option value="fr">Français</option>
        <option value="en">English</option>
      </select>
    </div>
    <LaunchList />
  </div>
</template>

<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
