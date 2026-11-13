import { Router } from 'express'
import { postContactMessageHandler } from '../controllers/contactController.js'

export const contactRouter = Router()

contactRouter.post('/', postContactMessageHandler)
