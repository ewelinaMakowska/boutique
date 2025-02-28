"use client"

import { useState, useEffect } from "react"
import { useMediaQuery, CircularProgress } from "@mui/material"
import { useTheme } from "@mui/material/styles"
import { useRouter, useSearchParams } from "next/navigation"

type InfiniteScrollProps = {
  ref: React.RefObject<HTMLDivElement>
  fetchFn: (page: number) => Promise<any>
  currentPage: number | string
  totalItems: number | string
  totalPages: number | string
  onItemsUpdate: (items: Array<any>) => void
}

const InfiniteScroll = ({
  ref,
  fetchFn,
  currentPage,
  totalItems,
  totalPages,
  onItemsUpdate
}: InfiniteScrollProps) => {
    const [loading, setLoading] = useState(false)
    const [intTotalPages, setIntTotalPages] = useState(Number(totalPages))
    const [intCurrentPage, setIntCurrentPage] = useState(Number(currentPage))

    const theme = useTheme()
    const isXsScreen = useMediaQuery(theme.breakpoints.only("xs"))

    const router = useRouter()
    const searchParams = useSearchParams()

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

          const params = new URLSearchParams(searchParams.toString())
          params.set("page", nextPage.toString())
          await router.push(`?${params.toString()}`, { scroll: false })

          const res = await fetchFn(nextPage)
          if (!res) return

          setIntTotalPages(res.pagination.totalPages)
          setIntCurrentPage(nextPage)
          onItemsUpdate(res.data)
        } catch (error) {
          console.error("Błąd pobierania danych:", error)
        } finally {
          setLoading(false)
        }
      }

      fetchData()
    }, [loading, isXsScreen])

    return isXsScreen ? (
      <div>
        <div 
          ref={ref}
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '30px 0'
          }}
        >
          <CircularProgress 
            size="4rem"
            color="#190034"
          />
        </div>

        <div>
          <p 
            style={{
              textAlign: 'center'
            }}
          >
            Ładowanie produktów...
          </p>
        </div>
      </div>
    ) : null
}

export default InfiniteScroll