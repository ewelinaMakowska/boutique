"use client"

import { useState, useEffect } from "react"
import { useMediaQuery } from "@mui/material"
import { useTheme } from "@mui/material/styles"

type InfiniteScrollProps = {
  ref: React.RefObject<HTMLDivElement>
  items: Array<any>
  fetch_fn: (page: number) => Promise<any>
  current_page: number | string
  total_items: number | string
  total_pages: number | string
  on_items_update: (items: Array<any>) => void
}

const InfiniteScroll = ({
  ref,
  items,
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

    const theme = useTheme()
    const isXsScreen = useMediaQuery(theme.breakpoints.only("xs"))

    useEffect(() => {
      if (!isXsScreen) return

      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !loading) {
          setLoading(true)
        }
      })

      if (ref?.current) observer.observe(ref.current)

      return () => observer.disconnect()
    }, [loading, ref, isXsScreen])

    useEffect(() => {
      if (!loading || !isXsScreen) return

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

          setIntItems((prevItems) => [...prevItems, ...res.data])
          on_items_update(intItems)

        } catch (error) {
          console.error("Błąd pobierania danych:", error)
        } finally {
          setLoading(false)
        }
      }

      fetchData()
    }, [loading, isXsScreen])

    return isXsScreen ? (
      <div ref={ref}>
        Loader...
      </div>
    ) : null
}

export default InfiniteScroll