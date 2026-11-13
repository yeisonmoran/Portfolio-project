import {
  clearChatHistory,
  getChatHistory,
  sendChatMessage,
} from '../services/chatService.js'

export async function getChatHistoryHandler(req, res, next) {
  try {
    const history = await getChatHistory(req.params.sessionId)
    res.json(history)
  } catch (error) {
    next(error)
  }
}

export async function postChatMessageHandler(req, res, next) {
  try {
    const result = await sendChatMessage({
      sessionId: req.body?.sessionId,
      message: req.body?.message,
    })

    res.status(201).json(result)
  } catch (error) {
    next(error)
  }
}

export async function deleteChatHistoryHandler(req, res, next) {
  try {
    await clearChatHistory(req.params.sessionId)
    res.status(204).end()
  } catch (error) {
    next(error)
  }
}
