"use client"

import Grid from "@mui/material/Grid2"
import { useState, useRef } from "react"
import { Dresses } from "../../models/Dresses"

import ProductThumb from "./ProductThumb"
import CustomPagination from "../CustomPagination"
import InfiniteScroll from "../InfiniteScroll"
import CircularLoader from "../CircularLoader"

type DressesClientIndexProps = {
  dresses: Dresses
  totalItems: number | string
  totalPages: number | string
  currentPage: number | string
  pageSize: number | string
}

const DressesClientIndex = ({
  dresses,
  totalItems,
  totalPages,
  currentPage,
  pageSize,
}: DressesClientIndexProps) => {
    const infiniteScrollRef = useRef<HTMLDivElement | null>(null)

    const [intDresses, setIntDresses] = useState(dresses)
    const [loading, setLoading] = useState(false)
    const [loaded, setLoaded] = useState(false)

    const fetchMoreDresses = async (page: number) => {
      console.log("Fetching more dresses...", page)
      setLoaded(false)
      setLoading(true)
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
        setLoaded(true)
        return resJson
      } catch (error) {
        console.error("Błąd pobierania sukienek:", error)
        setLoaded(false)
        return null
      } finally {
        setLoading(false)
      }
    }

    const handleDressesScrollUpdate = newDresses => {
      setIntDresses(prevDresses =>  [...prevDresses, ...newDresses])
    }

    const handleDressesPaginationUpdate = newDresses => {
      setIntDresses(() => newDresses)
    }

    return (
      <Grid container spacing={2} sx={{ padding: "24px" }}>
        <Grid size={12}>
          <h1>Sukienki</h1>
        </Grid>

        { 
          loaded ? (
          <div>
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
              <InfiniteScroll 
                ref={infiniteScrollRef}
                fetchFn={fetchMoreDresses}
                currentPage={currentPage}
                totalItems={totalItems}
                totalPages={totalPages}
                onItemsUpdate={handleDressesScrollUpdate}
              />
            </Grid>
          </div>
          ) : loading ? (
          <Grid size={12}>
            <CircularLoader />
          </Grid>
          ) : (
          <Grid size={12}>
            <p
            style={{
              textAlign: 'center'
            }}
            >
              Nie udało się pobrać produktów. Spróbuj odświeżyć stronę.
            </p>
          </Grid>
          )
        }

        <Grid size={12}>
          <CustomPagination 
            currentPage={currentPage}
            fetchFn={fetchMoreDresses}
            onItemsUpdate={handleDressesPaginationUpdate}
            totalPages={Number(totalPages)}
            totalItems={Number(totalItems)}
            pageSize={Number(pageSize)}
          />
        </Grid>
      </Grid>
    )
}

export default DressesClientIndex
