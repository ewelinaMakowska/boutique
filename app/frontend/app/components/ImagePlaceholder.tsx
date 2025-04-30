interface ImagePlaceholderProps {
  width?: string,
  height?: string,
  text?: string,
  fontSize?: string
}

const ImagePlaceholder = ({
  width = '500px',
  height = '750px',
  text = 'Zdjęcie wkrótce',
  fontSize = '26px'
}: ImagePlaceholderProps) => {
  return (
    <div 
      style={{
        width,
        height,
        backgroundColor: '#a9a6ad',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ffffff',
        maxWidth: '100%'
      }}
    >
      <p style={{ fontSize }}>{text}</p>
    </div>
  )
}

export default ImagePlaceholder