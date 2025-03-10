import Grid from "@mui/material/Grid2"

const FetchFailedErrorInfo = () => {
  return (     
    <Grid 
      size={12} 
      sx={{ textAlign: "center", marginBottom: '30px'}}>
      <p>Nie udało się pobrać produktów. Spróbuj odświeżyć stronę.</p>
    </Grid>
  )
}  

export default FetchFailedErrorInfo
