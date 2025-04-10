import Grid from "@mui/material/Grid2"

import ProductThumb from "./ProductThumb"
import CustomPagination from "../CustomPagination"
import CircularLoader from "../CircularLoader"
import FetchFailedErrorInfo from "./FetchFailedErrorInfo"
import NoProducts from "./NoProducts"
import SortSelect from "../SortSelect"
import FiltersContainer from "../filters/FiltersContainer"
import Filters from "../../models/Filters"

interface DressesClientIndexViewProps {
  dresses: any[]
  loading: boolean
  totalPages: number
  loaded: boolean
  noProducts: boolean
  currentPage: string
  currentSort: string
  filters: Filters | null
}

const sortOptions = [
  { value: '', text: 'Domyślne sortowanie' },
  { value: "price_asc", text: 'Cena - od najniższej' },
  { value: 'price_desc', text: 'Cena - od najwyższej' },
  { value: 'new_first', text: 'Od najnowszych' },
  { value: 'old_first', text: 'Od najstarszych' },
]

const DressesClientIndexView = ({
  dresses,
  loading,
  totalPages,
  loaded,
  noProducts,
  currentPage,
  currentSort,
  filters,
}: DressesClientIndexViewProps) => {
  return (
    <Grid container spacing={2} className="page-container">
      <Grid size={12}>
        <h1>Sukienki</h1>
      </Grid>

      <Grid size={12}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <FiltersContainer 
            filters={filters} 
            loadingError={!filters} 
          />

          <div>
            <SortSelect 
              currentSort={currentSort} 
              defaultValue={""} 
              sortOptions={sortOptions} 
            />
          </div>
        </div>
      </Grid>

      {loaded && !loading && (
        <>
          <Grid size={12}>
            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "2rem",
              justifyContent: "space-between",
            }}>
              {dresses.map((p) => (
                <ProductThumb key={p.id} id={p.id} name={p.name} image={p.image} price={p.price} />
              ))}
            </div>
          </Grid>
          <Grid size={12}>
            <CustomPagination currentPage={Number(currentPage) || 1} totalPages={Number(totalPages)} />
          </Grid>
        </>
      )}

      {loading && (
        <Grid size={12} sx={{ textAlign: "center", marginTop: "20px" }}>
          <CircularLoader />
        </Grid>
      )}

      {!loading && !loaded && <FetchFailedErrorInfo />}
      {noProducts && <NoProducts />}
    </Grid>
  )
}

export default DressesClientIndexView
