"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import CircularLoader from "./CircularLoader"

interface AdditionalParams {
  [paramName: string]: any
}

interface InfiniteScrollProps {
  ref: React.RefObject<HTMLDivElement>
  fetchFn: (page: string, additionalParams: AdditionalParams, mergeItems : boolean) => Promise<any>
  additionalParams: AdditionalParams
  currentPage: number | string
  totalItems: number | string
  totalPages: number | string
}

const InfiniteScroll = ({
  ref,
  fetchFn,
  additionalParams,
  currentPage,
  totalItems,
  totalPages,
}: InfiniteScrollProps) => {
  const [loading, setLoading] = useState(false)
  const [intTotalPages, setIntTotalPages] = useState(Number(totalPages))
  const [intCurrentPage, setIntCurrentPage] = useState(Number(currentPage))
  const [lastFetchedPage, setLastFetchedPage] = useState(Number(currentPage))

  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    setIntTotalPages(Number(totalPages))
    setIntCurrentPage(Number(currentPage))
    setLastFetchedPage(Number(currentPage))
  }, [currentPage, totalPages])

  useEffect(() => {
    if (loading) return

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !loading) {
        setLoading(true)
      }
    })

    if (ref?.current) observer.observe(ref.current)

    return () => observer.disconnect()
  }, [loading, ref])

  useEffect(() => {
    if (!loading ) return

    const fetchData = async () => {
      try {
        const nextPage = intCurrentPage + 1
        if (nextPage > intTotalPages || nextPage <= lastFetchedPage) {
          setLoading(false)
          return
        }

        const params = new URLSearchParams(searchParams.toString())
        params.set("page", nextPage.toString())
        await router.push(`?${params.toString()}`, { scroll: false })

        const res = 
        nextPage === 1 
          ? await fetchFn(nextPage.toString(), additionalParams, false)
          : await fetchFn(nextPage.toString(), additionalParams, true)
        if (!res) return

        setIntTotalPages(res.pagination.totalPages)
        setIntCurrentPage(nextPage)
        setLastFetchedPage(nextPage)
      } catch (error) {
        console.error("Błąd pobierania danych:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [loading, intCurrentPage, lastFetchedPage])

  return intCurrentPage < intTotalPages ? (
    <div ref={ref}>
      {loading && <CircularLoader />}
    </div>
  ) : null
}

export default InfiniteScroll