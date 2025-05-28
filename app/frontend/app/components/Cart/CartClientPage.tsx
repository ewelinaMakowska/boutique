'use client'

import { Divider } from "@mui/material"
import Grid from '@mui/material/Grid2'
import styles from './Cart.module.scss'
import { useSelector, useDispatch } from 'react-redux'
import { type RootState} from '../../store/store'
import cartSlice from '../../store/cartSlice'
import FullProductDetailsList from "./FullProductDetailsList"

const CartClientPage = () => {
  const dispatch = useDispatch()
  const cart = useSelector((state: RootState) => state.cart)
  
  return (
    <Grid 
      container 
      spacing={2} 
      className='page-container'
    >
      <Grid size={12}>
        <h1>Koszyk</h1>
      </Grid>

      {(cart.items.length > 0) 
      ? (<Grid 
        container 
        spacing={2} 
        size={12}
      >
        <Grid 
          size={{ xs: 12, lg: 6 }}
        >
          <div className="col-inner-wrapper">
            <h2>Produkty</h2>
            <FullProductDetailsList />
          </div>
        </Grid>

        <Grid 
          size={{ xs: 12, lg: 6 }}
        >
          <div className="col-inner-wrapper">
            <h2>Podsumowanie</h2>
          </div>
        </Grid>
      </Grid>)
      : (
        <Grid 
          size={{ xs: 12 }}
        >
          <div className={styles['info-wrapper']}>
            W Twoim koszyku nie ma jeszcze produktów
          </div>
        </Grid>
      )}
    </Grid>
  )
}

export default CartClientPage