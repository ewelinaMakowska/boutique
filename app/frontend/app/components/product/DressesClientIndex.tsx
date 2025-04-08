"use client"

import Grid from "@mui/material/Grid2"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from 'next/navigation'

import Dresses from "../../models/Dresses"
import ProductThumb from "./ProductThumb"
import CustomPagination from "../CustomPagination"
import CircularLoader from "../CircularLoader"
import FetchFailedErrorInfo from "./FetchFailedErrorInfo"
import NoProducts from "./NoProducts"
import SortSelect from "../SortSelect"
import FiltersContainer from "../FiltersContainer"
import Filters from "../../models/Filters"

interface DressesClientIndexProps {
  initialResponse: any,
  availableFilters: any,
  initialFiltersData: any,
}

const DressesClientIndex = ({
  initialResponse,
  availableFilters,
  initialFiltersData,
}: DressesClientIndexProps) => {
  const [intDresses, setIntDresses] = useState(initialResponse.data)
  const [intLoading, setIntLoading] = useState(false)
  const [intTotalPages, setIntTotalPages] = useState(initialResponse.pagination.totalPages)

  const [loaded, setLoaded] = useState(Array.isArray(initialResponse.data))
  const [noProducts, setNoProducts] = useState(false)

  const router = useRouter()

  const searchParams = useSearchParams()
  const currentPage = searchParams.get('page') || '1'
  const currentSort = searchParams.get('sort') || ''

  const filters = new Filters(initialFiltersData.data)
  const filtersConfig = filters.filtersUiBase
  const filtersNames = filters.allFiltersNames

  //refresh data when response from server fetch is available
  useEffect(() => {
    console.log('use effect')
    setIntDresses(initialResponse.data)
    setIntTotalPages(initialResponse.pagination.totalPages)
  }, [initialResponse])

/*   useEffect(() => {
    console.log('main use effect')
    if (loaded) return
    fetchMoreDresses()
  }, [searchParams]) */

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

  const fetchMoreDresses = async () => {
    console.log('CLIENT FETCH PRODUCTS')
    setIntLoading(true)
    setLoaded(false)
    setNoProducts(false)

    const apiUrl = new URL(`${process.env.NEXT_PUBLIC_API_URL_2}/api/products`)
    console.log('searchParams', searchParams)

    const reqParams = Object.fromEntries(searchParams.entries())
    reqParams.category_id = '1'
    reqParams.limit = '12'
    if (!reqParams.sort) reqParams.sort = ''
    if (!reqParams.page) reqParams.page = '1'

    console.log('reqParams', reqParams)

    apiUrl.search = new URLSearchParams(reqParams).toString()

    try {
      const res = await fetch(apiUrl.toString())
      if (!res.ok) throw new Error("Błąd pobierania")

      const resJson = await res.json()
      setIntDresses(resJson.data)

      setIntTotalPages(resJson.pagination.totalPages)

      setLoaded(true)
      if (resJson.data.length === 0) setNoProducts(true)
      return resJson
    } catch (error) {
      console.error("❌ Błąd pobierania sukienek:", error)
      setLoaded(false)
      return null
    } finally {
      setIntLoading(false)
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
          <FiltersContainer
            availableFilters={filtersNames}
            filtersConfig={filtersConfig}
          />

          <div>
            <SortSelect 
              currentSort={currentSort || ''}
              defaultValue={""}
              sortOptions={sortOptions}
            />
          </div>
        </div>
      </Grid>

      {(loaded && !intLoading) 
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
                  currentPage={Number(currentPage) || 1}
                  totalPages={Number(intTotalPages)}
                />
              </Grid>
          </div>
        ) 
        : null
      }
      
      {intLoading 
        ? (
        <Grid 
          size={12} 
          sx={{ textAlign: "center", marginTop: "20px" }}
        >
          <CircularLoader />
        </Grid>) 
        : null
      }

      { (!intLoading && !loaded) 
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
