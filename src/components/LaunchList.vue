<template>
  <div class="container mx-auto px-2 sm:px-4 py-8">
    <h1 class="text-3xl font-bold mb-6 text-center">{{ $t('title') }}</h1>
    <YearFilter :launches="launches" @yearChange="filterByYear" />
    <div class="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-4 mb-6">
      <select v-model="selectedRocket" @change="resetPage" class="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 w-full sm:w-auto">
        <option value="">{{ $t('allRockets') }}</option>
        <option v-for="rocket in rocketNames" :key="rocket" :value="rocket">{{ rocket }}</option>
      </select>
      <select v-model="selectedSite" @change="resetPage" class="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 w-full sm:w-auto">
        <option value="">{{ $t('allSites') }}</option>
        <option v-for="site in siteNames" :key="site" :value="site">{{ site }}</option>
      </select>
      <input
        v-model="searchTerm"
        type="text"
        :placeholder="$t('searchPlaceholder')"
        class="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 min-w-0"
      />
      <select v-model="sortOption" @change="resetPage" class="px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 w-full sm:w-auto">
        <option value="date-desc">{{ $t('dateRecent') }}</option>
        <option value="date-asc">{{ $t('dateOld') }}</option>
        <option value="name-asc">{{ $t('nameAZ') }}</option>
        <option value="name-desc">{{ $t('nameZA') }}</option>
      </select>
      <button @click="toggleShowFavorites" :class="['px-3 py-2 rounded', showFavorites ? 'bg-yellow-300' : 'bg-gray-200', 'hover:bg-yellow-200', 'w-full', 'sm:w-auto']">
        {{ showFavorites ? $t('seeAll') : $t('seeFavorites') }}
      </button>
    </div>
    <div v-if="isLoading">
      <Loader />
    </div>
    <div v-else>
      <LaunchDetail v-if="selectedLaunch" :launch="selectedLaunch" @close="selectedLaunch = null" />
      <div v-else>
        <div v-if="paginatedLaunches.length === 0" class="text-center text-gray-500 mt-8">
          {{ $t('noLaunch') }}
        </div>
        <div v-else>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div v-for="launch in paginatedLaunches" :key="launch.flight_number"
                 class="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer relative"
                 @click="showDetail(launch)">
              <button
                @click.stop="toggleFavorite(launch.flight_number)"
                class="absolute top-2 right-2 text-2xl focus:outline-none"
                :title="isFavorite(launch.flight_number) ? $t('removeFavorite') : $t('addFavorite')"
              >
                <span :class="isFavorite(launch.flight_number) ? 'text-yellow-400' : 'text-gray-300'">
                  ★
                </span>
              </button>
              <h2 class="text-xl font-semibold mb-2">{{ launch.mission_name }}</h2>
              <p class="text-gray-600 mb-4">{{ $t('date') }}: {{ new Date(launch.launch_date_local).toLocaleDateString() }}</p>
              <p class="text-gray-600 mb-4">{{ $t('rocket') }}: {{ launch.rocket.rocket_name }}</p>
              <p class="text-gray-600">{{ $t('site') }}: {{ launch.launch_site.site_name }}</p>
            </div>
          </div>
          <div class="flex flex-col sm:flex-row justify-center items-center mt-8 space-y-2 sm:space-y-0 sm:space-x-2">
            <button
              @click="prevPage"
              :disabled="currentPage === 1"
              class="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50 w-full sm:w-auto"
            >{{ $t('previous') }}</button>
            <span class="mx-2">{{ $t('page') }} {{ currentPage }} / {{ totalPages }}</span>
            <button
              @click="nextPage"
              :disabled="currentPage === totalPages"
              class="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 disabled:opacity-50 w-full sm:w-auto"
            >{{ $t('next') }}</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch, defineAsyncComponent } from 'vue'
import axios from 'axios'
import YearFilter from './YearFilter.vue'
import Loader from './Loader.vue'

const LaunchDetail = defineAsyncComponent(() => import('./LaunchDetail.vue'))

interface Launch {
  flight_number: number
  mission_name: string
  launch_date_local: string
  launch_year?: string | number
  details?: string
  rocket: {
    rocket_name: string
  }
  launch_site: {
    site_name: string
  }
  links?: {
    mission_patch?: string
    video_link?: string
  }
}

const launches = ref<Launch[]>([])
const selectedYear = ref('')
const selectedRocket = ref('')
const selectedSite = ref('')
const isLoading = ref(true)
const selectedLaunch = ref<Launch | null>(null)
const searchTerm = ref('')
const currentPage = ref(1)
const pageSize = ref(9)
const sortOption = ref('date-desc')
const favorites = ref<number[]>([])
const showFavorites = ref(false)

const rocketNames = computed(() => {
  return Array.from(new Set(launches.value.map(l => l.rocket.rocket_name))).sort()
})
const siteNames = computed(() => {
  return Array.from(new Set(launches.value.map(l => l.launch_site.site_name))).sort()
})

const filteredLaunches = computed(() => {
  let filtered = launches.value
  if (selectedYear.value) {
    filtered = filtered.filter(launch => {
      const year = launch.launch_year
        ? launch.launch_year.toString()
        : new Date(launch.launch_date_local).getFullYear().toString()
      return year === selectedYear.value
    })
  }
  if (selectedRocket.value) {
    filtered = filtered.filter(launch => launch.rocket.rocket_name === selectedRocket.value)
  }
  if (selectedSite.value) {
    filtered = filtered.filter(launch => launch.launch_site.site_name === selectedSite.value)
  }
  if (searchTerm.value.trim() !== '') {
    filtered = filtered.filter(launch =>
      launch.mission_name.toLowerCase().includes(searchTerm.value.trim().toLowerCase())
    )
  }
  if (showFavorites.value) {
    filtered = filtered.filter(launch => favorites.value.includes(launch.flight_number))
  }
  // Tri
  if (sortOption.value === 'date-desc') {
    filtered = filtered.slice().sort((a, b) => new Date(b.launch_date_local).getTime() - new Date(a.launch_date_local).getTime())
  } else if (sortOption.value === 'date-asc') {
    filtered = filtered.slice().sort((a, b) => new Date(a.launch_date_local).getTime() - new Date(b.launch_date_local).getTime())
  } else if (sortOption.value === 'name-asc') {
    filtered = filtered.slice().sort((a, b) => a.mission_name.localeCompare(b.mission_name))
  } else if (sortOption.value === 'name-desc') {
    filtered = filtered.slice().sort((a, b) => b.mission_name.localeCompare(a.mission_name))
  }
  return filtered
})

const totalPages = computed(() =>
  Math.max(1, Math.ceil(filteredLaunches.value.length / pageSize.value))
)

const paginatedLaunches = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  const end = start + pageSize.value
  return filteredLaunches.value.slice(start, end)
})

const prevPage = () => {
  if (currentPage.value > 1) currentPage.value--
}
const nextPage = () => {
  if (currentPage.value < totalPages.value) currentPage.value++
}

const resetPage = () => {
  currentPage.value = 1
}

watch([filteredLaunches, pageSize, sortOption], () => {
  currentPage.value = 1
})

const FAVORITES_KEY = 'spacex-favorites'

const loadFavorites = () => {
  const fav = localStorage.getItem(FAVORITES_KEY)
  favorites.value = fav ? JSON.parse(fav) : []
}
const saveFavorites = () => {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites.value))
}
const toggleFavorite = (flightNumber: number) => {
  if (favorites.value.includes(flightNumber)) {
    favorites.value = favorites.value.filter(f => f !== flightNumber)
  } else {
    favorites.value.push(flightNumber)
  }
  saveFavorites()
}
const isFavorite = (flightNumber: number) => favorites.value.includes(flightNumber)
const toggleShowFavorites = () => {
  showFavorites.value = !showFavorites.value
  resetPage()
}

const fetchLaunches = async () => {
  try {
    isLoading.value = true
    const response = await axios.get('https://api.spacexdata.com/v3/launches')
    launches.value = response.data
    loadFavorites()
  } catch (error) {
    console.error('Error fetching launches:', error)
  } finally {
    isLoading.value = false
  }
}

const filterByYear = (year: string) => {
  selectedYear.value = year
  selectedLaunch.value = null
  searchTerm.value = ''
  currentPage.value = 1
}

const showDetail = (launch: Launch) => {
  selectedLaunch.value = launch
}

onMounted(() => {
  fetchLaunches()
})
</script> 