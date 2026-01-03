<template>
  <div class="max-w-2xl mx-auto p-4 space-y-4">
    <h2 class="text-2xl font-bold mb-4">Candidates</h2>

    <div v-if="!poll || poll.candidates.length === 0" class="text-gray-500">
      No candidates added yet.
    </div>

    <div v-else class="space-y-3">
      <div
        v-for="c in poll.candidates"
        :key="c.id"
        class="p-4 border rounded shadow flex gap-4"
      >
        <img
          v-if="c.photo"
          :src="c.photo"
          alt="Candidate photo"
          class="w-20 h-20 object-cover rounded"
        />
        <div>
          <h3 class="text-lg font-semibold">{{ c.name }}</h3>
          <p class="text-gray-600">{{ c.manifesto }}</p>
          <p v-if="pollStatus === 'Ended'" class="text-gray-800 font-bold mt-1">
            Votes: {{ c.votes }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePolls } from '@/composables/usePolls'

const props = defineProps({
  pollId: { type: String, required: true }
})

const { store, getPollStatus } = usePolls()

// poll is reactive
const poll = computed(() => store.polls.find(p => p.id === props.pollId))

// pollStatus is reactive
const pollStatus = computed(() => (poll.value ? getPollStatus(poll.value) : ''))
</script>
