<template>
  <div class="p-4 border rounded bg-white shadow mt-4">
    <h3 class="text-xl font-bold mb-2">Results</h3>

    <div v-if="!poll" class="text-gray-500">
      Poll not found.
    </div>

    <div v-else-if="poll.candidates.length === 0" class="text-gray-500">
      No candidates added yet.
    </div>

    <table v-else class="w-full border-collapse border">
      <thead>
        <tr class="bg-gray-100">
          <th class="border px-2 py-1 text-left">Candidate</th>
          <th class="border px-2 py-1 text-left">Votes</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="c in poll.candidates" :key="c.id">
          <td class="border px-2 py-1">{{ c.name }}</td>
          <td class="border px-2 py-1">{{ c.votes }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePolls } from '@/composables/usePolls'

const props = defineProps({
  pollId: { type: String, required: true }
})

const { store } = usePolls()

// this is for making poll reactive
const poll = computed(() => store.polls.find(p => p.id === props.pollId))
</script>
