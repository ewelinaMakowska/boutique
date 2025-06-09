const baseUrl = `${process.env.SERVER_API_URL}/api`
const baseUrlClient = `${process.env.NEXT_PUBLIC_API_URL}/api`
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

    console.log('wysyłam req na url:', url)

    try {
      const res = await fetch(url, nextOpts)
      return await res.json()
    } catch (error) {
      console.error('sendGet error:', error)
      return null
    }
  }

  static async sendGetClient(endpoint: string, params: Record<string, any> = {}) {
    const query = new URLSearchParams(params).toString()
    const url = `${baseUrlClient}/${endpoint}${query ? `?${query}` : ''}`

    console.log('wysyłam req na url:', url)

    try {
      const res = await fetch(url)
      return await res.json()
    } catch (error) {
      console.error('sendGet error:', error)
      return null
    }
  }

  static async sendPostClient(endpoint: string, bodyData: Record<string, any> = {},
  headers: HeadersInit = {}) {
    const url = `${baseUrlClient}/${endpoint}`
    console.log('wysyłam post req na url:', url)

    try {
      const res = await fetch(url, {
          method: 'POST',
          headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
        body: JSON.stringify(bodyData)
      })
      return await res.json()
    } catch (error) {
      console.error('sendPost error:', error)
      return null
    }
  }
}
