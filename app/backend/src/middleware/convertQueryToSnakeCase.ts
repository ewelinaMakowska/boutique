import { Request, Response, NextFunction } from 'express'
import { deepSnakeCase } from '../helpers/misc'

export const convertQueryToSnakeCase = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  req.query = deepSnakeCase(req.query)
  next()
}
