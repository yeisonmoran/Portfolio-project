import { saveContactMessage } from '../services/contactService.js'

export async function postContactMessageHandler(req, res, next) {
  try {
    const result = await saveContactMessage(req.body)
    res.status(201).json(result)
  } catch (error) {
    next(error)
  }
}
