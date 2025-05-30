import { CircularProgress } from '@mui/material'

interface CircularLoaderPropsInterface {
  message?: string
}

const CircularLoader = ({ message } : CircularLoaderPropsInterface) => {
  const displayMessage = message || 'Ładowanie produktów...'
  return (
    <div
      style={{
        marginTop: '30px',
        marginBottom: '60px',
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          margin: '30px 0',
          color: '#190034',
        }}
      >
        <CircularProgress size="4rem" color="inherit" />
      </div>

      <div>
        <p
          style={{
            textAlign: 'center',
          }}
        >
          { displayMessage }
        </p>
      </div>
    </div>
  )
}

export default CircularLoader
