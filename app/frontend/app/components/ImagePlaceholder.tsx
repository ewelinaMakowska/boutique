interface ImagePlaceholderProps {
  width?: string,
  height?: string,
  text?: string
}

const ImagePlaceholder = ({
  width = '300px',
  height = '450px',
  text = 'Zdjęcie wkrótce'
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
        color: '#ffffff'
      }}
    >
      <p>{text}</p>
    </div>
  )
}

export default ImagePlaceholder