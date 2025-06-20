import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableRow from '@mui/material/TableRow'
import TableFooter from '@mui/material/TableFooter'
import MoneyDisplay from '../MoneyDisplay'
import styles from './Cart.module.scss'

interface CartSummaryTableInterface {
  estimatedCostOfDelivery: number
  partialSum: number
  totalSum: number
}
const CartSummaryTable = ({
  estimatedCostOfDelivery,
  partialSum,
  totalSum,
}: CartSummaryTableInterface) => {
  const rows = [
    { name: 'Suma częściowa', amount: partialSum },
    //{ name: 'Szacowany koszt wysyłki', amount: estimatedCostOfDelivery },
  ]
  return (
    <div className={styles['summary-wrapper']}>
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
                  <MoneyDisplay amount={totalSum} />
                </b>
              </TableCell>
            </TableRow>
          </TableFooter>
        </Table>
      </TableContainer>
    </div>
  )
}

export default CartSummaryTable
