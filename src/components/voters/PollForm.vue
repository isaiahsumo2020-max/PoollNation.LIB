<template>
  <div class="flex items-center justify-center bg-gradient-to from-gray-100 to-gray-200 px-4 py-8">
    <div class="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8">
      <!-- for the header -->
      <h2 class="text-3xl font-extrabold text-blue-800 mb-2 text-center">
        Create New Poll
      </h2>
      <p class="text-sm text-gray-500 mb-8 text-center">
        Set up a new poll with start and end time
      </p>

      <form @submit.prevent="submitPoll" class="space-y-6">
        <!-- Titl of the poll to be createde -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Poll Title</label>
          <input
            v-model.trim="title"
            type="text"
            placeholder="e.g. Student Union Election"
            class="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>

        <!-- describe the poll -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Description</label>
          <textarea
            v-model.trim="description"
            rows="3"
            placeholder="Brief description of the poll"
            class="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          ></textarea>
        </div>

        <!-- starting Time -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">Start Date & Time</label>
          <input
            v-model="startTime"
            type="datetime-local"
            class="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>

        <!-- endig time -->
        <div>
          <label class="block text-sm font-semibold text-gray-700 mb-1">End Date & Time</label>
          <input
            v-model="endTime"
            type="datetime-local"
            class="w-full rounded-lg border border-gray-300 px-4 py-2 focus:ring-2 focus:ring-purple-500 focus:outline-none"
          />
        </div>

        <!-- Error -->
        <p v-if="error" class="text-sm text-red-600 bg-red-100 px-3 py-2 rounded-lg">
          {{ error }}
        </p>

        <!-- Button -->
        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-purple-600 text-white font-semibold py-3 rounded-xl shadow hover:bg-purple-700 transition duration-200 disabled:opacity-50"
        >
          {{ loading ? 'Creating Poll...' : 'Create Poll' }}
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { usePolls } from '@/composables/usePolls'

const { store, saveToStorage } = usePolls()

const title = ref('')
const description = ref('')
const startTime = ref('')
const endTime = ref('')
const error = ref('')
const loading = ref(false)

const submitPoll = () => {
  error.value = ''

  // validate the title of the pol 
  if (title.value.length < 3) {
    error.value = 'Title must be at least 3 characters.'
    return
  }
  if (!startTime.value || !endTime.value) {
    error.value = 'Start and end time are required.'
    return
  }
  if (new Date(endTime.value) <= new Date(startTime.value)) {
    error.value = 'End time must be after start time.'
    return
  }

  loading.value = true

  const newPoll = {
    id: Date.now(),
    title: title.value,
    description: description.value,
    startTime: startTime.value,
    endTime: endTime.value,
    candidates: [],
    voters: []
  }

  store.addPoll(newPoll)
  saveToStorage()

  // reset form
  title.value = ''
  description.value = ''
  startTime.value = ''
  endTime.value = ''
  loading.value = false
}
</script>
