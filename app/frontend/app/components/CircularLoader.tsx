import { CircularProgress } from "@mui/material"

const CircularLoader = () => {
    return (
      <div>
        <div 
          style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            margin: '30px 0'
          }}
        >
          <CircularProgress 
            size="4rem"
            color="#190034"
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