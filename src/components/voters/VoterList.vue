<template>
  <div class="p-4 border rounded bg-gray-600 shadow mt-4">
    <h3 class="text-xl font-bold mb-2">Voters</h3>

    <div v-if="!poll || poll.voters.length === 0" class="text-gray-500">
      No voters added yet.
    </div>

    <ul v-else class="space-y-2">
      <li
        v-for="voter in poll.voters"
        :key="voter.id"
        class="flex justify-between items-center border-b pb-2"
      >
        <span class="font-semibold">{{ voter.name }}</span>
        <span class="text-sm text-gray-600">
          {{ voter.hasVoted ? '✅ Voted' : '❌ Not Voted' }}
        </span>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePolls } from '@/composables/usePolls'

const props = defineProps({
  pollId: { type: String, required: true }
})

const { store } = usePolls()

// this will make the poll reactive
const poll = computed(() => store.polls.find(p => p.id === props.pollId))
</script>
