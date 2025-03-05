"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import CircularLoader from "./CircularLoader"

interface InfiniteScrollProps {
  on: Boolean,
  ref: React.RefObject<HTMLDivElement>
  currentPage: number
  totalItems: number
  totalPages: number
  loading: Boolean
}

const InfiniteScroll = ({
  on,
  ref,
  currentPage,
  totalItems,
  totalPages,
  loading
}: InfiniteScrollProps) => {
  const router = useRouter()
  const searchParams = useSearchParams()

  useEffect(() => {
    //jezeli zmienia się jakikolwiek query param to zmień page na 1
    //chodzi o obsługę zmian wprowadzonych przez pasek url
  
  }, [searchParams])

  useEffect(() => {
    if (loading || !on) return

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !loading) {
        const nextPage = currentPage + 1
        const newParams = new URLSearchParams(searchParams)
        newParams.set('page', nextPage.toString())
        router.push(`?${newParams.toString()}`, { scroll: false })
      }
    })

    if (ref?.current) observer.observe(ref.current)

    return () => observer.disconnect()
  }, [loading, ref, on])

 
  return on && (currentPage < totalPages) ? (
    <div ref={ref}>
      {loading && <CircularLoader />}
    </div>
  ) : null
}

export default InfiniteScroll