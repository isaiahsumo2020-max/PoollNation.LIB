
import { defineStore } from 'pinia'

export const usePollStore = defineStore('usePollStore', {
  state: () => ({
    polls: [] 
  }),

  actions: {
    // for Polls
    setPolls(polls) {
      this.polls = polls
    },
    addPoll(poll) {
      this.polls.push(poll)
    },
    updatePoll(updatedPoll) {
      const index = this.polls.findIndex(p => p.id === updatedPoll.id)
      if (index !== -1) this.polls[index] = updatedPoll
    },
    deletePoll(id) {
      this.polls = this.polls.filter(p => p.id !== id)
    },

    // for candidites
    addCandidate(pollId, candidate) {
      const poll = this.polls.find(p => p.id === pollId)
      if (poll) {
        if (!poll.candidates) poll.candidates = []
        poll.candidates.push(candidate)
      }
    },
    deleteCandidate(pollId, candidateId) {
      const poll = this.polls.find(p => p.id === pollId)
      if (poll && poll.candidates) {
        poll.candidates = poll.candidates.filter(c => c.id !== candidateId)
      }
    },

    // this for Voters
    addVoter(pollId, voter) {
      const poll = this.polls.find(p => p.id === pollId)
      if (poll) {
        if (!poll.voters) poll.voters = []
        poll.voters.push(voter)
      }
    },
    deleteVoter(pollId, voterId) {
      const poll = this.polls.find(p => p.id === pollId)
      if (poll && poll.voters) {
        poll.voters = poll.voters.filter(v => v.id !== voterId)
      }
    }
  }
})
