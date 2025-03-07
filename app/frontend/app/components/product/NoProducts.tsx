import Grid from "@mui/material/Grid2"

const NoProducts = () => {
  return (     
    <Grid 
      size={12} 
      sx={{ textAlign: "center", }}>
      <p>Nie znaleziono produktów.</p>
    </Grid>
  )
}  

export default NoProducts
