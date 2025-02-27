"use client"

import { useState, useEffect } from "react"

type InfiniteScrollProps = {
  items: Array<any>
  loader_ref: React.RefObject<HTMLDivElement>
  fetch_fn: (page: number) => Promise<any>
  current_page: number | string
  total_items: number | string
  total_pages: number | string
  on_items_update: (items: Array<any>) => void
}

const InfiniteScroll = ({
  items,
  loader_ref,
  fetch_fn,
  current_page,
  total_items,
  total_pages,
  on_items_update
}: InfiniteScrollProps) => {
    const [loading, setLoading] = useState(false)
    const [intItems, setIntItems] = useState(items)
    const [intTotalPages, setIntTotalPages] = useState(Number(total_pages))
    const [intCurrentPage, setIntCurrentPage] = useState(Number(current_page))

    useEffect(() => {
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !loading) {
          setLoading(true)
        }
      })

      if (loader_ref.current) observer.observe(loader_ref.current)

      return () => observer.disconnect()
    }, [loading, loader_ref])

    useEffect(() => {
      if (!loading) return

      const fetchData = async () => {
        try {
          const nextPage = intCurrentPage + 1
          if (nextPage > intTotalPages) {
            setLoading(false)
            return
          }

          const res = await fetch_fn(nextPage)
          if (!res) return

          setIntTotalPages(res.pagination.totalPages)
          setIntCurrentPage(nextPage)

          const updatedItems = [...intItems, ...res.data]
          setIntItems(updatedItems)

          on_items_update(updatedItems)

        } catch (error) {
          console.error("Błąd pobierania danych:", error)
        } finally {
          setLoading(false)
        }
      }

      fetchData()
    }, [loading])

    return <div ref={loader_ref}>Loader...</div>
}

export default InfiniteScroll
