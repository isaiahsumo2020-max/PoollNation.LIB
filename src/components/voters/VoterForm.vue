<template>
  <div class="max-w-md mx-auto p-4 bg-white shadow rounded">
    <h2 class="text-xl font-bold mb-4">Add Voter</h2>

    <form @submit.prevent="submitVoter" class="space-y-4">
      <div>
        <label class="block mb-1 font-semibold">Full Name</label>
        <input
          v-model.trim="name"
          type="text"
          placeholder="Voter full name"
          class="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-purple-500 focus:outline-none"
          required
        />
      </div>

      <div>
        <label class="block mb-1 font-semibold">Unique ID (Email or Phone)</label>
        <input
          v-model.trim="identifier"
          type="text"
          placeholder="Enter unique ID"
          class="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-purple-500 focus:outline-none"
          required
        />
      </div>

      <p v-if="error" class="text-sm text-red-600 bg-red-100 px-3 py-2 rounded">
        {{ error }}
      </p>

      <button
        type="submit"
        :disabled="loading"
        class="w-full bg-purple-600 text-white font-semibold py-2 rounded-lg shadow hover:bg-purple-700 transition disabled:opacity-50"
      >
        {{ loading ? 'Adding Voter...' : 'Add Voter' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { usePolls } from '@/composables/usePolls'

const props = defineProps({
  pollId: { type: Number, required: true }
})

const { store, saveToStorage } = usePolls()

const name = ref('')
const identifier = ref('')
const error = ref('')
const loading = ref(false)

const submitVoter = () => {
  error.value = ''

  const poll = store.polls.find(p => p.id === props.pollId)
  if (!poll) {
    error.value = 'Poll not found ❌'
    return
  }

  // Check uniqueness will tell you if the voter was added
  const exists = poll.voters?.find(v => v.id === identifier.value)
  if (exists) {
    error.value = 'Voter already exists in this poll ❌'
    return
  }

  loading.value = true

  // Use to store action
  store.addVoter(props.pollId, {
    id: identifier.value,
    name: name.value,
    hasVoted: false
  })

  saveToStorage()

  // Reset form
  name.value = ''
  identifier.value = ''
  loading.value = false
}
</script>
