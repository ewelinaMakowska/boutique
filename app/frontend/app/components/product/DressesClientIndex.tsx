"use client";

import Grid from "@mui/material/Grid2"
import Pagination from "@mui/material/Pagination"
import ProductThumb from "./ProductThumb"
import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Dresses } from "../../models/Dresses"
import { useMediaQuery } from "@mui/material"
import { useTheme } from "@mui/material/styles"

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
  const [page, setPage] = useState(Number(current_page))
  const router = useRouter()
  const searchParams = useSearchParams()
  const theme = useTheme()
  const isLargerScreen = useMediaQuery(theme.breakpoints.up("sm"))

  useEffect(() => {
    setPage(Number(current_page))
  }, [current_page])

  const handleChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)

    const params = new URLSearchParams(searchParams.toString())
    params.set("page", value.toString())
    router.push(`?${params.toString()}`, { scroll: false })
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
        <Pagination
          count={Number(total_pages)}
          page={page}
          shape="rounded"
          onChange={handleChange}
          className="pagination"
        />
      </Grid>
    </Grid>
  )
}

export default DressesClientIndex
