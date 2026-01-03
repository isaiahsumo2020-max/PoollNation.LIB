<template>
  <div class="p-4 border rounded bg-white shadow mt-4">
    <h3 class="text-xl font-bold mb-2">Voting Panel</h3>

    <div v-if="!poll" class="text-gray-500">
      Poll not found.
    </div>

    <div v-else>
      <div v-if="poll.voters.length === 0" class="text-gray-500 mb-2">
        No voters registered yet.
      </div>

      <div v-if="poll.candidates.length === 0" class="text-gray-500 mb-2">
        No candidates added yet.
      </div>

      <div v-if="poll.voters.length > 0 && poll.candidates.length > 0" class="space-y-4">
        <div v-for="voter in poll.voters" :key="voter.id" class="border p-2 rounded">
          <p class="font-semibold">{{ voter.name }}</p>
          <p class="text-sm text-gray-600">
            Status: {{ voter.hasVoted ? '✅ Voted' : '❌ Not Voted' }}
          </p>

          <div v-if="!voter.hasVoted" class="mt-2 space-x-2">
            <button
              v-for="candidate in poll.candidates"
              :key="candidate.id"
              @click="castVote(voter.id, candidate.id)"
              class="bg-purple-500 text-white px-2 py-1 rounded hover:bg-purple-600"
            >
              Vote {{ candidate.name }}
            </button>
          </div>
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

const { store, saveToStorage } = usePolls()

// it makes poll reactive
const poll = computed(() => store.polls.find(p => p.id === props.pollId))

// logic for voting
const castVote = (voterId, candidateId) => {
  const p = poll.value
  if (!p) return

  const voter = p.voters.find(v => v.id === voterId)
  const candidate = p.candidates.find(c => c.id === candidateId)

  if (!voter || !candidate) return

  if (voter.hasVoted) {
    alert('This voter has already voted! ❌')
    return
  }

  voter.hasVoted = true
  candidate.votes = (candidate.votes || 0) + 1

  saveToStorage()
  alert(`Vote cast successfully for ${candidate.name}! ✅`)
}
</script>
