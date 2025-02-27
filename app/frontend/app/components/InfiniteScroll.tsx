"use client"

import { useState, useEffect, useRef } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useMediaQuery } from "@mui/material"
import { useTheme } from "@mui/material/styles"

type InfiniteScrollProps = {
  items: Array<any>
  loader_ref: any,
  fetch_fn: any,
  current_page: number | string
  total_items: number | string
  total_pages: number | string
  on_items_update: any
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
    const [intTotalItems, setIntTotalItems] = useState(Number(total_items))
    const [intCurrentPage, setIntCurrentPage] = useState(Number(current_page))

    useEffect(() => {
      const observer = new IntersectionObserver((entries) => {
        console.log('entries', entries)
        if (entries[0].isIntersecting && !loading) {
          setLoading(true)
        }
      })
      if (loader_ref.current) observer.observe(loader_ref.current)
      return () => observer.disconnect()
    }, [loading])

    useEffect(() => {
      if (!loading) return

      const nextPage = intCurrentPage + 1
      if (nextPage > intTotalPages) {
        setLoading(false)
        return
      }

      const intFetchFn = async (param) => {
        const res = await fetch_fn(param)  
        setLoading(false)

        setIntTotalPages(res.pagination.totalPages)
        setIntTotalItems(res.pagination.totalItems)
        setIntCurrentPage(nextPage)

        //const updatedItems = [...intItems, ...res.data]
        setIntItems((prevItems) => [...prevItems, ...res.data])
       // setIntItems(updatedItems)
        on_items_update(intItems)
      }

      intFetchFn(intCurrentPage)
    }, [loading])
  
  return ( 
    <div>
      loader
    </div>
  )
}

export default InfiniteScroll
