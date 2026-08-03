const stripTrailingSlashes = (url: string) => url.replace(/\/+$/, '')

const baseUrl = `${stripTrailingSlashes(process.env.SERVER_API_URL || '')}/api` // NOSONAR
const baseUrlClient = `${stripTrailingSlashes(process.env.NEXT_PUBLIC_API_URL || '')}/api` // NOSONAR
const defaultNextOpts: RequestInit = {
  next: { revalidate: 60 },
}

export default class ReqSender {
  static async sendGet(
    endpoint: string,
    params: Record<string, any> = {},
    nextOpts: RequestInit = defaultNextOpts
  ) {
    const query = new URLSearchParams(params).toString()
    const url = `${baseUrl}/${endpoint}${query ? `?${query}` : ''}`

    try {
      const res = await fetch(url, nextOpts)
      return await res.json()
    } catch (error) {
      return null
    }
  }

  static async sendGetClient(endpoint: string, params: Record<string, any> = {}) {
    const query = new URLSearchParams(params).toString()
    const url = `${baseUrlClient}/${endpoint}${query ? `?${query}` : ''}`

    try {
      const res = await fetch(url)
      return await res.json()
    } catch (error) {
      console.error('sendGet error:', error)
      return null
    }
  }

  static async sendPostClient(endpoint: string, bodyData: string, headers: HeadersInit = {}) {
    const url = `${baseUrlClient}/${endpoint}`

    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        body: bodyData,
      })
      return await res.json()
    } catch (error) {
      return null
    }
  }
}
