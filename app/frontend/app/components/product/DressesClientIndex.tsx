"use client"

import Grid from "@mui/material/Grid2"
import { FormControl, InputLabel, Select, MenuItem, useMediaQuery } from "@mui/material"
import { useTheme } from "@mui/material/styles"

import { useState, useRef } from "react"
import { useRouter, useSearchParams } from 'next/navigation'

import Dresses from "../../models/Dresses"
import ProductThumb from "./ProductThumb"
import CustomPagination from "../CustomPagination"
import InfiniteScroll from "../InfiniteScroll"
import CircularLoader from "../CircularLoader"
import NoProducts from "./NoProducts"
import SortSelect from "../SortSelect"

interface DressesClientIndexProps {
  dresses: Dresses | null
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
  const [loaded, setLoaded] = useState(Array.isArray(dresses))

  const router = useRouter()

  const searchParams = useSearchParams()
  const page = searchParams.get('page') || '1'

  const sortOptions = [
    {
      value: '',
      text: 'Domyślne sortowanie'
    },
    {
      value: "price_asc",
      text: 'Cena - od najniższej'
    },
    {
      value: 'price_desc',
      text: 'Cena - od najwyższej'
    },
    {
      value: 'new_first',
      text: 'Od najnowszych'
    },
    {
      value: 'old_first',
      text: 'Od najstarszych'
    }
  ]

  const [sort, setSort] = useState(searchParams.get('sort') || '')

  const theme = useTheme()
  const isLargerScreen = useMediaQuery(theme.breakpoints.up("sm"))

  const additionalParams = {
    sort: sort || null
  }

  const handleSortChange = async (event: PointerEvent) => {
    const newSortValue = event.target.value as string

    setSort(newSortValue) 

    const newParams = new URLSearchParams(searchParams.toString())
    newParams.set('sort', newSortValue)
    await router.push(`?${newParams.toString()}`, { scroll: false })
    additionalParams.sort = newSortValue
    const res = await fetchMoreDresses(page, additionalParams)
    if (!res) return

    handleDressesUpdate(res.data)
  }

  const fetchMoreDresses = async (page: number, additionalParams: any) => {
    console.log("Fetching more dresses...", page)
    setLoading(true)
    setLoaded(false)

    const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL_2}/api/products`)
    const queryParams = new URLSearchParams({
      page,
      category_id: "1",
      limit: "12",
      ...(additionalParams.sort ? { sort: additionalParams.sort } : {})
    })

    apiUrl.search = queryParams.toString()

    try {
      const res = await fetch(apiUrl.toString())
      if (!res.ok) throw new Error("Błąd pobierania")

      const resJson = await res.json()
      setLoaded(true)
      return resJson
    } catch (error) {
      console.error("❌ Błąd pobierania sukienek:", error)
      setLoaded(false)
      return null
    } finally {
      setLoading(false)
    }
  }

  const handleDressesScrollUpdate = (newDresses: Dresses) => {
    setIntDresses((prevDresses) => [...prevDresses, ...newDresses])
  }

  const handleDressesPaginationUpdate = (newDresses: Dresses) => {
    setIntDresses(newDresses)
  }

  const handleDressesUpdate = (newDresses: Dresses) => {
    isLargerScreen ? handleDressesPaginationUpdate(res.data) : handleDressesScrollUpdate(res.data)
  }

  return (
    <Grid 
      container 
      spacing={2} 
      className="page-container"
    >
      <Grid size={12}>
        <h1>Sukienki</h1>
      </Grid>

      <Grid size={12}>
        <div 
          style={{
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          <div>
            filtry
          </div>

          <div>
            <SortSelect 
              value={sort || ''}
              defaultValue={""}
              sortOptions={sortOptions}
            />

    {/*         <FormControl fullWidth>
              <Select
                id="sort-select"
                value={sort || ''}
                defaultValue=""
                onChange={handleSortChange}
                displayEmpty
              >
                <MenuItem value="">Domyślne sortowanie</MenuItem>
                <MenuItem value={'price_asc'}>Cena - od najniższej</MenuItem>
                <MenuItem value={'price_desc'}>Cena - od najwyższej</MenuItem>
                <MenuItem value={'new_first'}>Od najnowszych</MenuItem>
                <MenuItem value={'old_first'}>Od najstarszych</MenuItem>
              </Select>
            </FormControl> */}
          </div>
        </div>
      </Grid>

      {loaded ? (
        <Grid size={12}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "2rem",
              justifyContent: "space-between",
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

          {!isLargerScreen ? 
            <Grid size={12}>
              <InfiniteScroll
                ref={infiniteScrollRef}
                fetchFn={fetchMoreDresses}
                additionalParams={additionalParams}
                currentPage={currentPage}
                totalItems={totalItems}
                totalPages={totalPages}
                onItemsUpdate={handleDressesScrollUpdate}
              />
            </Grid> : null
          }
        </Grid>
      ) : loading && !isLargerScreen ? (
        <Grid 
          size={12} 
          sx={{ textAlign: "center", marginTop: "20px" }}
        >
          <CircularLoader />
        </Grid>
      ) : (
       <NoProducts />
      )}

      {isLargerScreen ? 
        <Grid size={12}>
          <CustomPagination
            currentPage={currentPage}
            fetchFn={fetchMoreDresses}
            additionalParams={additionalParams}
            onItemsUpdate={handleDressesPaginationUpdate}
            totalPages={Number(totalPages)}
            totalItems={Number(totalItems)}
            pageSize={Number(pageSize)}
          />
        </Grid> : 
        null
      }
    </Grid>
  )
}

export default DressesClientIndex
