import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableRow from '@mui/material/TableRow'
import TableFooter from '@mui/material/TableFooter'
import MoneyDisplay from '../MoneyDisplay'
import styles from '../Cart/Cart.module.scss'
import checkoutStyles from './Checkout.module.scss'
import Order from '../../models/Order'

interface OrderSummaryInterface {
  order: Order
}
const OrderSummary = ({
  order
}: OrderSummaryInterface) => {
  const rows = [
    { 
      name: 'Koszt produktów', 
      amount: order.productsCost,
      visible: order.hasProducts
    },
    { 
      name: 'Koszt wysyłki', 
      amount: order.shippingCost,
      visible: order.shippingMethod !== ''
    },
  ].filter(el => el.visible)

  return (
    <div className={styles['summary-wrapper']} style={{width: '100%', maxWidth: '100%'}}>
      <TableContainer>
        <Table>
          <TableBody>
            {rows.map((row, idx) => (
              <TableRow key={idx}>
                <TableCell>{row.name}</TableCell>
                <TableCell align="right">
                  <MoneyDisplay amount={row.amount} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
          <TableFooter>
            <TableRow>
              <TableCell className={styles['table-summary']}>
                <b>Suma</b>
              </TableCell>
              <TableCell align="right" className={styles['table-summary']}>
                <b>
                  <MoneyDisplay amount={order.totalCost} />
                </b>
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </div>
  )
}

export default OrderSummary
