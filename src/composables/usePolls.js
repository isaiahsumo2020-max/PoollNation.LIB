
import { computed } from 'vue'
import { usePollStore } from '@/store/usePollStore'

export function usePolls() {
  const store = usePollStore()

  const saveToStorage = () => {
    localStorage.setItem('polls', JSON.stringify(store.polls))
  }

  // Load polls from localStorage
  const loadFromStorage = () => {
    const data = localStorage.getItem('polls')
    if (data) {
      store.setPolls(JSON.parse(data))
    }
  }

  // for Deleting a poll 
  const deletePoll = (id) => {
    store.polls = store.polls.filter(poll => poll.id !== id)
    saveToStorage()
  }

  // Determine poll status
  const getPollStatus = (poll) => {
    const now = new Date()
    const start = new Date(poll.startTime)
    const end = new Date(poll.endTime)

    if (now < start) return 'Upcoming'
    if (now > end) return 'Ended'
    return 'Ongoing'
  }

  // Computed: get only ongoing polls (optional)
  const ongoingPolls = computed(() =>
    store.polls.filter(p => getPollStatus(p) === 'Ongoing')
  )

  return {
    store,
    saveToStorage,
    loadFromStorage,
    deletePoll,    
    getPollStatus,
    ongoingPolls
  }
}
