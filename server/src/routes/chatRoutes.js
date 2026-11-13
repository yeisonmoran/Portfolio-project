import { Router } from 'express'
import {
  deleteChatHistoryHandler,
  getChatHistoryHandler,
  postChatMessageHandler,
} from '../controllers/chatController.js'

export const chatRouter = Router()

chatRouter.get('/:sessionId', getChatHistoryHandler)
chatRouter.post('/', postChatMessageHandler)
chatRouter.delete('/:sessionId', deleteChatHistoryHandler)
