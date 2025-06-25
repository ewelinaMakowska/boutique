import Grid from '@mui/material/Grid2'
import FetchFailedErrorInfo from './FetchFailedErrorInfo'
import NoProducts from './NoProducts'
import ProductList from './ProductList'
import SortSelect from '../SortSelect'
import FiltersContainer from '../FiltersC/FiltersContainer'
import AppliedFiltersDisplay from '../FiltersC/AppliedFiltersDisplay'
import CustomPagination from '../CustomPagination/CustomPagination'

interface ProductIndexTemplateProps {
  title: string
  products: any[]
  totalPages: number | string
  loaded: boolean
  noProducts: boolean
  currentPage: string
  currentSort: string
  sortOptions: { value: string; text: string }[]
  filtersData: any
}

const ProductIndexTemplate = ({
  title,
  products,
  totalPages,
  loaded,
  noProducts,
  currentPage,
  currentSort,
  sortOptions,
  filtersData,
}: ProductIndexTemplateProps) => {
  return (
    <Grid container spacing={2} className="page-container">
      <Grid size={12}>
        <h1>{title}</h1>
      </Grid>
      <Grid size={12}>
        <div className="filters-and-sort-wrapper">
          <FiltersContainer filtersData={filtersData} loadingError={!filtersData} />
          <AppliedFiltersDisplay filtersData={filtersData} />
          <div className="sort-select-wrapper">
            <SortSelect defaultValue={' '} currentSort={currentSort} sortOptions={sortOptions} />
          </div>
        </div>
      </Grid>

      {loaded && !noProducts && (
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
