"use client"

import Grid from "@mui/material/Grid2"
import { useMediaQuery } from "@mui/material"
import { useTheme } from "@mui/material/styles"

import { useState, useRef, useEffect } from "react"
import { useRouter, useSearchParams } from 'next/navigation'

import Dresses from "../../models/Dresses"
import ProductThumb from "./ProductThumb"
import CustomPagination from "../CustomPagination"
import InfiniteScroll from "../InfiniteScroll"
import CircularLoader from "../CircularLoader"
import NoProducts from "./NoProducts"
import SortSelect from "../SortSelect"
import Filters from "../Filters"

interface DressesClientIndexProps {
  dresses: Dresses | null
  totalItems: number
  totalPages: number
  currentPage: number
  pageSize: number
}

const DressesClientIndex = ({
  dresses,
  totalItems,
  totalPages,
  currentPage,
  pageSize,
}: DressesClientIndexProps) => {
  const infiniteScrollRef = useRef<HTMLDivElement | null>(null)

  const [intTotalPages, setIntTotalPages] = useState(totalPages)
  const [intTotalItems, setIntTotalItems] = useState(totalItems)
  const [intPageSize, setIntPageSize] = useState(pageSize)

  const [intDresses, setIntDresses] = useState(dresses)
  const [loading, setLoading] = useState(false)
  const [loaded, setLoaded] = useState(Array.isArray(dresses))

  const router = useRouter()

  const searchParams = useSearchParams()
  const page = searchParams.get('page') || '1'
  const sort = searchParams.get('sort') || ''
  const [additionalParams, setAdditionalParams] = useState(Object.fromEntries(searchParams.entries().filter(([key]) => key !== 'page')))
  const [prevAdditionalParams, setPrevAdditionalParams] = useState({})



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

  const theme = useTheme()
  const isLargerScreen = useMediaQuery(theme.breakpoints.up("sm"))
  const [infiniteScroll, setInfiniteScroll] = useState(null)
  const [pendingDresses, setPendingDresses] = useState<Dresses | null>(null)

  useEffect(() => {
   if (isLargerScreen === null) {
    setInfiniteScroll(null)

   } else if (isLargerScreen === true) {
    setInfiniteScroll(false)

   } else if (isLargerScreen === false) {
    setInfiniteScroll(true)
   }
  }, [isLargerScreen])

  useEffect(() => {
    if (!pendingDresses) return
    handleDressesUpdate(pendingDresses)
    setPendingDresses(null)
   }, [pendingDresses])

  useEffect(() => {
    const page = searchParams.get('page') || '1'
    const remainingParams = Object.fromEntries(searchParams.entries().filter(([key]) => key !== 'page'))
    fetchMoreDresses(page, remainingParams)
    setAdditionalParams(remainingParams)
  }, [searchParams])

  useEffect(() => {
    setPrevAdditionalParams(additionalParams)
    if (JSON.stringify(prevAdditionalParams) === JSON.stringify(additionalParams)) return
    const page = searchParams.get('page') || '1'
    if (page === '1') return
    const newParams = new URLSearchParams(searchParams)
    newParams.set('page', '1')
    router.push(`?${newParams.toString()}`, { scroll: false })
  }, [additionalParams])

  const fetchMoreDresses = async (page: string, additionalParams: any) => {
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

      setIntTotalPages(resJson.pagination.totalPages)
      setIntPageSize(resJson.pagination.pageSize)
      setIntTotalItems(resJson.pagination.totalItems)

      setPendingDresses(resJson.data)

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
    if (infiniteScroll === true) {
      handleDressesScrollUpdate(newDresses)
    } else if (infiniteScroll === false) {
      handleDressesPaginationUpdate(newDresses)
    }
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
          <Filters />

          <div>
            <SortSelect 
              value={sort || ''}
              defaultValue={""}
              sortOptions={sortOptions}
            />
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
                on={infiniteScroll}
                loading={loading}
                ref={infiniteScrollRef}
                currentPage={currentPage}
                totalItems={totalItems}
                totalPages={totalPages}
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
            totalPages={Number(intTotalPages)}
            totalItems={Number(intTotalItems)}
            pageSize={Number(intPageSize)}
          />
        </Grid> : 
        null
      }
    </Grid>
  )
}

export default DressesClientIndex
