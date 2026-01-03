<template>
  
  <div class="bg-gray-50 min-h-screen">
    <!-- Header -->
    <header class="bg-white shadow-sm py-4">
      <div class="max-w-5xl mx-auto px-4">
        <h1 class="text-3xl font-extrabold text-purple-700 text-center tracking-tight">
         Welcome to PoollNation.LIB
        </h1>
      </div>
    </header>

  
    <main class="max-w-5xl mx-auto px-4 py-6 space-y-8">
      <!-- where to Create a new poll -->
      <section class="bg-white rounded-xl shadow p-6">
        <PollForm />
      </section>

      <!-- show all polls -->
      <section class="bg-white rounded-xl shadow p-6">
        <PollList />
      </section>

      <!-- Manage each of your poll -->
      <section
        v-for="poll in polls"
        :key="poll.id"
        class="bg-white rounded-xl shadow p-6 space-y-4"
      >
        <h2 class="text-2xl font-bold text-gray-800 border-b pb-2">
          {{ poll.title }} - Manage
        </h2>

        <!-- Candidate Management -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <CandidateForm :pollId="poll.id" />
            <CandidateList :pollId="poll.id" />
          </div>
          <div>
            <VoterForm :pollId="poll.id" />
            <VoterList :pollId="poll.id" />
          </div>
        </div>

        <!-- Voting bord -->
        <div class="mt-4">
          <VoterPanel :pollId="poll.id" />
        </div>

        <!-- show sults -->
        <div class="mt-4">
          <ResultTable :pollId="poll.id" />
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { storeToRefs } from 'pinia'
import PollForm from '@/components/voters/PollForm.vue'
import PollList from '@/components/voters/PollList.vue'
import CandidateForm from '@/components/candidate/CandidateForm.vue'
import CandidateList from '@/components/candidate/CandidateList.vue'
import ResultTable from '@/components/candidate/ResultTable.vue'
import VoterForm from '@/components/voters/VoterForm.vue'
import VoterList from '@/components/voters/VoterList.vue'
import VoterPanel from '@/components/voters/VoterPanel.vue'
import { usePolls } from '@/composables/usePolls.js'

const { store: pollStore, loadFromStorage } = usePolls()
loadFromStorage()

const { polls } = storeToRefs(pollStore)
</script>
