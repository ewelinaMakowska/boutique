import Grid from '@mui/material/Grid2'
import { useMediaQuery, useTheme } from '@mui/material'
import CustomPagination from '../CustomPagination/CustomPagination'
import FetchFailedErrorInfo from './FetchFailedErrorInfo'
import NoProducts from './NoProducts'
import SortSelect from '../SortSelect'
import FiltersContainer from '../Filters/FiltersContainer'
import Filters from '../../models/Filters'
import AppliedFiltersDisplay from '../Filters/AppliedFiltersDisplay'
import ProductList from './ProductList'
import { ProductPatternInterface } from '../../models/ProductPattern'
import styles from './ProductIndex.module.scss'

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
  const theme = useTheme()
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'))
  const filtersAndSortWrapperClasses = isSmallScreen 
    ? [styles['filters-and-sort-wrapper'], styles['filters-and-sort-wrapper-mobile']].join(' ')
    : [styles['filters-and-sort-wrapper']].join(' ')

  const width100OnMobile = isSmallScreen
    ? [styles['w-100']].join(' ')
    : [].join(' ')

  return (
    <Grid 
      container 
      spacing={2} 
      className="page-container"
    >
      <Grid 
        size={12}
      >
        <h1>
          {title}
        </h1>
      </Grid>

      <Grid 
        size={12}
      >
        <div 
          className={filtersAndSortWrapperClasses}
        >
          <FiltersContainer 
            filters={filters} 
            loadingError={!filters} 
          />
          <AppliedFiltersDisplay 
            filters={filters}
          />
          <div
            className={width100OnMobile}
          >
            <SortSelect 
              currentSort={currentSort} 
              defaultValue={''} 
              sortOptions={sortOptions} 
            />
          </div>
        </div>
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
