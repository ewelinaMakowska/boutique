"use client"

import Grid from "@mui/material/Grid2"
import ProductThumb from "./ProductThumb"
import { useState, useRef } from "react"
import { Dresses } from "../../models/Dresses"

import CustomPagination from "../CustomPagination"
import InfiniteScroll from "../InfiniteScroll"

type DressesClientIndexProps = {
  dresses: Dresses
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
    const infiniteScrollRef = useRef<HTMLDivElement | null>(null)

    const [intDresses, setIntDresses] = useState(dresses)

    const fetchMoreDresses = async (page: number) => {
      console.log("Fetching more dresses...")

      const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL_2}/api/products`)
      const queryParams = new URLSearchParams({
        page: String(page),
        category_id: "1",
        limit: "12",
      })

      apiUrl.search = queryParams.toString()

      try {
        const res = await fetch(apiUrl.toString())
        if (!res.ok) return null

        const resJson = await res.json()
        return resJson
      } catch (error) {
        console.error("Błąd pobierania sukienek:", error)
        return null
      }
    }

    const handleDressesUpdate = (newDresses) => {
      console.log('handle dresses update', newDresses)
      //setIntDresses(newDresses)
      //setIntDresses((newDresses) => [...newDresses])
     /*  setIntDresses((prevDresses) => {
        console.log('prevDresses', prevDresses)
        console.log('newDresses', newDresses)
        return [...prevDresses, ...newDresses]}
      ) */
      setIntDresses(prevDresses => {
        console.log('prevDresses', prevDresses)
        console.log('newDresses', newDresses)
        const updatedDresses = [...prevDresses, ...newDresses]
        console.log('updatedDresses', updatedDresses)
        return updatedDresses
      })
    }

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

        <Grid size={12}>
          <CustomPagination 
            total_pages={Number(total_pages)}
            current_page={current_page}
          />
        </Grid>

        <Grid size={12}>
          <InfiniteScroll 
            ref={infiniteScrollRef}
            fetch_fn={fetchMoreDresses}
            current_page={current_page}
            total_items={total_items}
            total_pages={total_pages}
            on_items_update={handleDressesUpdate}
          />
        </Grid>
      </Grid>
    )
}

export default DressesClientIndex
