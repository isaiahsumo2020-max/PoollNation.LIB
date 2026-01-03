import { usePollStore } from '@/store/usePollStore'

export function useVoting() {
  const store = usePollStore()

  // Check if voting is allowed (poll is active)
  const canVote = (poll) => {
    const now = new Date()
    return now >= new Date(poll.startTime) && now <= new Date(poll.endTime)
  }

  // Cast a vote
  const vote = (pollId, voterId, candidateId) => {
    const poll = store.polls.find(p => p.id === pollId)
    if (!poll) return false

    const voter = poll.voters.find(v => v.id === voterId)
    if (!voter) return false
    if (voter.hasVoted) return false 

    const candidate = poll.candidates.find(c => c.id === candidateId)
    if (!candidate) return false

    // Register vote here 
    candidate.votes++
    voter.hasVoted = true

    // Save to localStorage
    localStorage.setItem('polls', JSON.stringify(store.polls))

    return true
  }

  // Get candidates ranked by votes
  const rankedCandidates = (poll) => {
    return [...poll.candidates].sort((a, b) => b.votes - a.votes)
  }

  return {
    store,
    canVote,
    vote,
    rankedCandidates
  }
}
