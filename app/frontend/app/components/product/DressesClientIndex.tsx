"use client"

import Grid from "@mui/material/Grid2"
import ProductThumb from "./ProductThumb"
import { useState, useEffect, useRef } from "react"
import { Dresses } from "../../models/Dresses"

import CustomPagination from "../CustomPagination"

type DressesClientIndexProps = {
  dresses: Dresses,
  total_items: number | string
  total_pages: number | string
  current_page: number | string
  page_size: number | string
}

const DressesClientIndex = ({
  dresses,
  total_items,
  total_pages,
  current_page,
  page_size,
}: DressesClientIndexProps) => {
    const loader = useRef(null)
    const [loading, setLoading] = useState(false)
    const [intDresses, setIntDresses] = useState(dresses)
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
      if (loader.current) observer.observe(loader.current)
      return () => observer.disconnect()
    }, [loading])

    useEffect(() => {
      if (!loading) return

      const fetchMoreDresses = async (page) => {
        console.log('fetch more dresses...')

        const nextPage = intCurrentPage + 1
        if (nextPage > intTotalPages) {
          setLoading(false)
          return
        }

        const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL_2}/api/products`)
        const queryParams = new URLSearchParams({
          page: String(nextPage),
          category_id: "1",
          limit: "12",
        })
        const nextFetchOptions = {
          next: { revalidate: 60 },
        }
      
        apiUrl.search = queryParams.toString()
      
        try {
          const res = await fetch(apiUrl.toString(), nextFetchOptions)
          if (!res.ok) return null
      
          const resJson = await res.json()

          setIntTotalPages(resJson.pagination.totalPages)
          setIntTotalItems(resJson.pagination.totalItems)
          setIntCurrentPage(nextPage)
          setIntDresses((prevDresses) => [...prevDresses, ...resJson.data])

          return resJson
        } catch (error) {
          console.error("Błąd pobierania sukienek:", error)
          return null
        } finally {
          setLoading(false)
        }
      }
      fetchMoreDresses(current_page)
    }, [loading])
  
  return (
    <Grid container spacing={2} sx={{ padding: "24px" }}>
      <Grid size={12}>
        <h1>Sukienki</h1>
      </Grid>

      <Grid size={12}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "2rem",
            justifyContent: "space-evenly",
          }}
        >
          {intDresses.map((p) => (
            <ProductThumb 
              key={p.id} 
              id={p.id} 
              name={p.name} 
              image={p.image} 
              price={p.price} 
            />
          ))}
        </div>
      </Grid>

      <Grid 
        size={12} 
      >
        <CustomPagination 
         total_pages={Number(intTotalPages)}
         current_page={intCurrentPage}
        />
      </Grid>

      <Grid 
        size={12} 
        ref={loader}
      >
        loader
      </Grid>
    </Grid>
  )
}

export default DressesClientIndex
