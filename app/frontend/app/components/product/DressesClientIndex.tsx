"use client"

import Grid from "@mui/material/Grid2"

import { useState } from "react"
import { useRouter, useSearchParams } from 'next/navigation'

import Dresses from "../../models/Dresses"
import ProductThumb from "./ProductThumb"
import CustomPagination from "../CustomPagination"
import CircularLoader from "../CircularLoader"
import FetchFailedErrorInfo from "./FetchFailedErrorInfo"
import NoProducts from "./NoProducts"
import SortSelect from "../SortSelect"
import Filters from "../Filters"

interface DressesClientIndexProps {
  dresses: Dresses | null
  totalItems: number | string | null
  totalPages: number | string | null
  currentPage: number | string | null
  pageSize: number | string | null
}

const DressesClientIndex = ({
  dresses,
  totalItems,
  totalPages,
  currentPage,
  pageSize,
}: DressesClientIndexProps) => {
  const [intDresses, setIntDresses] = useState(dresses)
  const [loading, setLoading] = useState(false)
  const [loaded, setLoaded] = useState(Array.isArray(dresses))
  const [noProducts, setNoProducts] = useState(false)

  const router = useRouter()

  const searchParams = useSearchParams()
  const page = searchParams.get('page') || '1'
  const sort = searchParams.get('sort') || ''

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

  const fetchMoreDresses = async (page: string, additionalParams: any) => {
    console.log('CLIENT FETCH PRODUCTS')
    console.log("Fetching more dresses...", page, additionalParams.sort)
    setLoading(true)
    setLoaded(false)
    setNoProducts(false)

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
      setIntDresses(resJson.data)
      setLoaded(true)
      if (resJson.data.length === 0) setNoProducts(true)
      return resJson
    } catch (error) {
      console.error("❌ Błąd pobierania sukienek:", error)
      setLoaded(false)
      return null
    } finally {
      setLoading(false)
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
         tutaj będą filtry

          <div>
            <SortSelect 
              value={sort || ''}
              defaultValue={""}
              sortOptions={sortOptions}
              parentOnSortChange={fetchMoreDresses}
            />
          </div>
        </div>
      </Grid>

      {(loaded && !loading) 
        ? (
          <div>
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
              </Grid>
              <Grid size={12}>
                <CustomPagination
                  parentFetchFn={fetchMoreDresses}
                  currentPage={currentPage}
                  totalPages={Number(totalPages)}
                  totalItems={Number(totalItems)}
                  pageSize={Number(pageSize)}
                />
              </Grid>
          </div>
        ) 
        : null
      }
      
      {loading 
        ? (
        <Grid 
          size={12} 
          sx={{ textAlign: "center", marginTop: "20px" }}
        >
          <CircularLoader />
        </Grid>) 
        : null
      }

      { (!loading && !loaded) 
        ? (<FetchFailedErrorInfo />)
        : null
      }
      
      { noProducts 
        ? (<NoProducts />)
        :null
      }

    </Grid>
  )
}

export default DressesClientIndex
