import type { Order } from 'sequelize'

export const getSortOrder = (sort: string | undefined): Order => {
  const orderMappings: Record<string, Order> = {
    default: [['createdAt', 'DESC'], ['id', 'ASC']],
    price_asc: [['price', 'ASC'], ['id', 'ASC']],
    price_desc: [['price', 'DESC'], ['id', 'ASC']],
    old_first: [['createdAt', 'ASC'], ['id', 'ASC']],
  }

  if (!sort || !orderMappings[sort]) return orderMappings.default
  return orderMappings[sort]
}