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

const fetchMoreDresses = () => {
  console.log('fetch more dresses...')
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

    const intTotalPages = total_pages
    const intCurrentPage = current_page
    const intDresses = dresses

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
      fetchMoreDresses()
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
          {dresses.map((p) => (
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
