import Grid from '@mui/material/Grid2'

const ProductNotFound = () => {
  return (
    <Grid 
      size={12} 
      sx={{ 
          textAlign: 'center',
          marginTop: '50px'
        }}
    >
      <p>Nie znaleziono produktu o podanym ID.</p>
    </Grid>
  )
}

export default ProductNotFound
