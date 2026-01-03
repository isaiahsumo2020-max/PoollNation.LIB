<template>
  <div class="max-w-md mx-auto p-4 bg-white shadow rounded">
    <h2 class="text-xl font-bold mb-4">Add Candidate</h2>

    <form @submit.prevent="submitCandidate" class="space-y-4">
      <!-- Full Name -->
      <div>
        <label class="block mb-1 font-semibold">Full Name</label>
        <input
          v-model.trim="name"
          type="text"
          placeholder="Candidate full name"
          class="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-green-500 focus:outline-none"
          required
        />
      </div>

      <!-- Photo -->
      <div>
        <label class="block mb-1 font-semibold">Photo URL</label>
        <input
          v-model.trim="photo"
          type="url"
          placeholder="Enter image URL"
          class="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-green-500 focus:outline-none"
        />
      </div>

      <!-- Manifesto -->
      <div>
        <label class="block mb-1 font-semibold">Manifesto</label>
        <textarea
          v-model.trim="manifesto"
          placeholder="Candidate goals and description"
          class="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-green-500 focus:outline-none"
          required
        ></textarea>
      </div>

      <!-- Error -->
      <p v-if="error" class="text-sm text-red-600 bg-red-100 px-3 py-2 rounded">
        {{ error }}
      </p>

      <!-- Button -->
      <button
        type="submit"
        :disabled="loading"
        class="w-full bg-green-600 text-white font-semibold py-2 rounded-lg shadow hover:bg-green-700 transition disabled:opacity-50"
      >
        {{ loading ? 'Adding Candidate...' : 'Add Candidate' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { v4 as uuidv4 } from 'uuid'
import { usePolls } from '@/composables/usePolls'

const props = defineProps({
  pollId: { type: Number, required: true }
})

const { store, saveToStorage } = usePolls()

const name = ref('')
const photo = ref('')
const manifesto = ref('')
const error = ref('')
const loading = ref(false)

const submitCandidate = () => {
  error.value = ''

  const poll = store.polls.find(p => p.id === props.pollId)
  if (!poll) {
    error.value = 'Poll not found ❌'
    return
  }

  loading.value = true

  const newCandidate = {
    id: uuidv4(),
    name: name.value,
    photo: photo.value || 'https://via.placeholder.com/150',
    manifesto: manifesto.value,
    votes: 0
  }

  // Use to store action
  store.addCandidate(props.pollId, newCandidate)
  saveToStorage()

  // Reset form
  name.value = ''
  photo.value = ''
  manifesto.value = ''
  loading.value = false
}
</script>
