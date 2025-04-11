const baseUrl = `${process.env.NEXT_PUBLIC_API_URL}/api`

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

    console.log('URL' , url)
    console.log('PARAMS', params)

    try {
      const res = await fetch(url, nextOpts)
      if (!res.ok) throw new Error(`Błąd: ${res.status}`)

      return await res.json()
    } catch (error) {
      console.error('sendGet error:', error)
      return null
    }
  }
}
