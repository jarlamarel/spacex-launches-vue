<template>
  <div class="bg-white rounded-lg shadow-md p-8 max-w-xl mx-auto">
    <button @click="$emit('close')" class="mb-4 text-blue-600 hover:underline">&larr; {{ $t('back') }}</button>
    <h2 class="text-2xl font-bold mb-4">{{ launch.mission_name }}</h2>
    <p class="mb-2"><span class="font-semibold">{{ $t('date') }} :</span> {{ new Date(launch.launch_date_local).toLocaleString() }}</p>
    <p class="mb-2"><span class="font-semibold">{{ $t('year') }} :</span> {{ launch.launch_year }}</p>
    <p class="mb-2"><span class="font-semibold">{{ $t('rocket') }} :</span> {{ launch.rocket.rocket_name }}</p>
    <p class="mb-2"><span class="font-semibold">{{ $t('site') }} :</span> {{ launch.launch_site.site_name }}</p>
    <p class="mb-2"><span class="font-semibold">{{ $t('details') }} :</span> {{ launch.details || $t('noDetails') }}</p>
    <div v-if="launch.links && launch.links.mission_patch" class="mt-4">
      <img :src="launch.links.mission_patch" :alt="launch.mission_name + ' patch'" class="w-32 h-32 object-contain mx-auto" loading="lazy" />
    </div>
    <div v-if="launch.links && launch.links.video_link" class="mt-4 text-center">
      <a :href="launch.links.video_link" target="_blank" class="text-blue-600 hover:underline">{{ $t('video') }}</a>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  launch: any
}>()
</script> 