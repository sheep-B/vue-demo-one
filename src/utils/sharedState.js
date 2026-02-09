import { reactive } from 'vue'

export const sharedState = reactive({
  messages: []
})

export const useSharedState = () => {
  const addMessage = (from, message) => {
    const timestamp = new Date().toLocaleTimeString()
    sharedState.messages.push({
      timestamp,
      from,
      message
    })
    
    // 限制消息数量
    if (sharedState.messages.length > 5) {
      sharedState.messages.shift()
    }
  }
  
  return {
    sharedState,
    addMessage
  }
}