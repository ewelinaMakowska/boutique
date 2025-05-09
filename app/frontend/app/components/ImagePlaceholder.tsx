interface ImagePlaceholderProps {
  width?: string,
  height?: string,
  text?: string,
  fontSize?: string
}

const ImagePlaceholder = ({
  width = '100%',
  text = 'Zdjęcie wkrótce',
  fontSize = '26px'
}: ImagePlaceholderProps) => {
  return (
    <div 
      style={{
        width,
        height: 'auto',
        aspectRatio: '2 / 3',
        backgroundColor: '#a9a6ad',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#ffffff',
        maxWidth: '100%'
      }}
    >
      <p style={{ fontSize, textAlign: 'center' }}>{text}</p>
    </div>
  )
}

export default ImagePlaceholder