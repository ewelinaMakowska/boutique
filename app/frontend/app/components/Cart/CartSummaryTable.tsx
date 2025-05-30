import Table from '@mui/material/Table'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TableRow from '@mui/material/TableRow'
import TableFooter from '@mui/material/TableFooter';
import MoneyDisplay from '../MoneyDisplay'

interface CartSummaryTableInterface {
  estimatedCostOfDelivery: number
  partialSum: number,
  totalSum: number
}
const CartSummaryTable = ({ estimatedCostOfDelivery, partialSum, totalSum } : CartSummaryTableInterface) => {
  const rows = [
    { name: 'Szacowany koszt wysyłki', amount: estimatedCostOfDelivery },
    { name: 'Suma częściowa', amount: partialSum },
  ]
  return (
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
            <TableCell><b>Suma</b></TableCell>
            <TableCell align="right">
              <b>
                 <MoneyDisplay amount={totalSum} />
              </b>
            </TableCell>
          </TableRow>
        </TableFooter>
      </Table>
  </TableContainer>
  )
}

export default CartSummaryTable