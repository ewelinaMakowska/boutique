import Grid from '@mui/material/Grid2'

import ProductThumb from './ProductThumb'
import CustomPagination from '../CustomPagination'
import CircularLoader from '../CircularLoader'
import FetchFailedErrorInfo from './FetchFailedErrorInfo'
import NoProducts from './NoProducts'
import SortSelect from '../SortSelect'
import FiltersContainer from '../filters/FiltersContainer'
import Filters from '../../models/Filters'

interface DressesClientIndexViewProps {
  dresses:  Array<Record<string, any>>
  totalPages: number | string
  loaded: boolean
  noProducts: boolean
  currentPage: string
  currentSort: string
  filters: Filters | null
  sortOptions: { value: string; text: string }[]
}

const DressesClientIndexView = ({
  dresses,
  totalPages,
  loaded,
  noProducts,
  currentPage,
  currentSort,
  filters,
  sortOptions,
}: DressesClientIndexViewProps) => {
  return (
    <Grid container spacing={2} className="page-container">
      <Grid size={12}>
        <h1>
          Sukienki
        </h1>
      </Grid>

      <Grid size={12}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <FiltersContainer filters={filters} loadingError={!filters} />

          <div>
            <SortSelect currentSort={currentSort} defaultValue={''} sortOptions={sortOptions} />
          </div>
        </div>
      </Grid>

      {loaded && (
        <>
          <Grid size={12}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '2rem',
                justifyContent: 'space-between',
              }}
            >
              {dresses.map((p) => (
                <ProductThumb key={p.id} id={p.id} name={p.name} image={p.image} price={p.price} />
              ))}
            </div>
          </Grid>
          <Grid size={12}>
            <CustomPagination
              currentPage={Number(currentPage) || 1}
              totalPages={Number(totalPages)}
            />
          </Grid>
        </>
      )}

      {!loaded && <FetchFailedErrorInfo />}
      {noProducts && <NoProducts />}
    </Grid>
  )
}

export default DressesClientIndexView
