import Grid from '@mui/material/Grid2'

import CustomPagination from '../CustomPagination/CustomPagination'
import FetchFailedErrorInfo from './FetchFailedErrorInfo'
import NoProducts from './NoProducts'
import SortSelect from '../SortSelect'
import FiltersContainer from '../Filters/FiltersContainer'
import Filters from '../../models/Filters'
import AppliedFiltersDisplay from '../Filters/AppliedFiltersDisplay'
import ProductList from './ProductList'
import { ProductPatternInterface } from '../../models/ProductPattern'

interface ProductIndexTemplateProps {
  title: string,
  products:  Array<ProductPatternInterface>
  totalPages: number | string
  loaded: boolean
  noProducts: boolean
  currentPage: string
  currentSort: string
  filters: Filters | null
  sortOptions: { value: string; text: string }[]
}

const ProductIndexTemplate = ({
  title,
  products,
  totalPages,
  loaded,
  noProducts,
  currentPage,
  currentSort,
  filters,
  sortOptions,
}: ProductIndexTemplateProps) => {
  return (
    <Grid container spacing={2} className="page-container">
      <Grid size={12}>
        <h1>
          {title}
        </h1>
      </Grid>

      <Grid size={12}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <FiltersContainer filters={filters} loadingError={!filters} />

          <div>
            <SortSelect 
              currentSort={currentSort} 
              defaultValue={''} 
              sortOptions={sortOptions} 
            />
          </div>
        </div>
      </Grid>

      <Grid size={12}>
       <AppliedFiltersDisplay filters={filters}/>
      </Grid>

      {(loaded && !noProducts) && (
        <>
          <ProductList products={products} />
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

export default ProductIndexTemplate
