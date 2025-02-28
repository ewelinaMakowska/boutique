import { CircularProgress } from "@mui/material"

const CircularLoader = () => {
    return (
      <div
        style={{
          marginTop: '30px',
          marginBottom: '60px'
        }}
      >
        <div 
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '30px 0',
            color: '#190034'
          }}
        >
          <CircularProgress 
            size="4rem"
            color="inherit"
          />
        </div>

        <div>
          <p 
            style={{
              textAlign: 'center'
            }}
          >
            Ładowanie produktów...
          </p>
        </div>
      </div>
    )
}

export default CircularLoader