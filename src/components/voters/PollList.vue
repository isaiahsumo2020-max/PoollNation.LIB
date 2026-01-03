<template>
  <div class="max-w-4xl mx-auto p-6 space-y-6">
    <!-- Header -->
    <h2 class="text-3xl font-extrabold text-purple-700 mb-4 text-center">
      All Polls
    </h2>

    <!-- Empty state -->
    <div v-if="store.polls.length === 0" class="text-gray-500 text-center py-10">
      No polls created yet.
    </div>

    <!-- Poll cards -->
    <div v-else class="space-y-4">
      <div
        v-for="poll in store.polls"
        :key="poll.id"
        class="p-6 bg-white border rounded-lg shadow-md hover:shadow-lg transition flex justify-between items-start"
      >
        <!-- Poll details -->
        <div class="space-y-2">
          <h3 class="text-xl font-semibold text-gray-800">{{ poll.title }}</h3>
          <p class="text-gray-600">{{ poll.description }}</p>
          <p class="text-sm">
            Status:
            <span
              :class="statusClass(getPollStatus(poll))"
              class="font-bold px-2 py-1 rounded text-white"
            >
              {{ getPollStatus(poll) }}
            </span>
          </p>
          <p class="text-sm text-gray-500">
            Start: {{ formatDate(poll.startTime) }} | End: {{ formatDate(poll.endTime) }}
          </p>
        </div>

        <!-- Actions -->
        <div class="flex flex-col gap-2">
          <button
            class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            View
          </button>
          <button
            @click="confirmDelete(poll.id)"
            class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { usePolls } from '@/composables/usePolls'

const { store, getPollStatus, deletePoll } = usePolls()

// Confirm before deleting
const confirmDelete = (pollId) => {
  if (confirm('⚠️ Are you sure you want to delete this poll? This action cannot be undone.')) {
    deletePoll(pollId)
  }
}

// Dynamic Tailwind classes for status
const statusClass = (status) => {
  if (status === 'Upcoming') return 'bg-yellow-500'
  if (status === 'Ongoing') return 'bg-green-500'
  if (status === 'Ended') return 'bg-gray-500'
  return ''
}

// Format datetime nicely
const formatDate = (date) => {
  if (!date) return ''
  const d = new Date(date)
  return `${d.toLocaleDateString()} ${d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`
}
</script>
