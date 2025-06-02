import { Request, Response, NextFunction } from 'express'
import { deepSnakeCase } from '../helpers/misc'
import type { ParsedQs } from 'qs'

export const convertQueryToSnakeCase = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  req.query = deepSnakeCase(req.query) as ParsedQs
  next()
}
