"use client"

import Grid from "@mui/material/Grid2"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from 'next/navigation'

import ProductThumb from "./ProductThumb"
import CustomPagination from "../CustomPagination"
import CircularLoader from "../CircularLoader"
import FetchFailedErrorInfo from "./FetchFailedErrorInfo"
import NoProducts from "./NoProducts"
import SortSelect from "../SortSelect"
import FiltersContainer from "../filters/FiltersContainer"
import Filters from "../../models/Filters"

interface DressesClientIndexProps {
  initialResponse: any,
  initialFiltersData: any,
}

const DressesClientIndex = ({
  initialResponse,
  initialFiltersData,
}: DressesClientIndexProps) => {
  const [intDresses, setIntDresses] = useState(initialResponse.data)
  const [intLoading, setIntLoading] = useState(false)
  const [intTotalPages, setIntTotalPages] = useState(initialResponse.pagination.totalPages)

  const [loaded, setLoaded] = useState(Array.isArray(initialResponse.data))
  const [noProducts, setNoProducts] = useState(false)

  const searchParams = useSearchParams()
  const currentPage = searchParams.get('page') || '1'
  const currentSort = searchParams.get('sort') || ''

  const filters: Filters | null = initialFiltersData ? new Filters(initialFiltersData.data) : null

  //refresh data when response from server fetch is available
  useEffect(() => {
    console.log('use effect')
    setIntDresses(initialResponse.data)
    setIntTotalPages(initialResponse.pagination.totalPages)
  }, [initialResponse])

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
            filters={filters}
            loadingError={!filters}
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
