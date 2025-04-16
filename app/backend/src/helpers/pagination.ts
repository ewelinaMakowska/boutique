export const getPaginationBasis = ( page?: string, limit?: string ) => {
  const pageNumber = parseInt(page || '1')
  const pageSize = parseInt(limit || '10')
  return {
    offset: (pageNumber - 1) * pageSize,
    pageNumber,
    pageSize
  }
}

export const getTotalPages = (count: number, pageSize: number) => Math.ceil(count / pageSize)