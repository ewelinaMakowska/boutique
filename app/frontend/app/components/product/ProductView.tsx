import ProductStock from "./ProductStock"
import ImagePlaceholder from "../ImagePlaceholder"
import MoneyDisplay from "../MoneyDisplay"
import { Divider, ToggleButtonGroup, ToggleButton, FormControl, InputLabel, Select, MenuItem } from "@mui/material"
import Grid from '@mui/material/Grid2'
import styles from './ProductView.module.scss'
import { SelectChangeEvent } from '@mui/material'
import { useLang } from '../../contexts/LangContext'

interface ProductViewProps {
  productPattern: any,
  handleSizeChoice: (event: SelectChangeEvent<unknown>) => void
  selectedSizeFromURL: string
  sizeOpts: Array<string>
  handleColorChoice: (event: SelectChangeEvent<unknown>) => void
  selectedColorFromURL: string,
  colorOpts: Array<string>
  stock: number | null
  isStockLoading: boolean
  stockLoadingError: string | null
}

const ProductView = ({
  productPattern,
  handleSizeChoice,
  sizeOpts,
  selectedSizeFromURL,
  handleColorChoice,
  colorOpts,
  selectedColorFromURL,
  stock,
  isStockLoading,
  stockLoadingError
}: ProductViewProps) => {
  const lang = useLang()

  return (
    <div>
      { productPattern ?
      (<Grid container spacing={2} className="page-container">
        <Grid size={12}>
          <h1>{productPattern.name}</h1>
        </Grid>

        <Grid container spacing={2} size={12}>
          <Grid size={6}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {productPattern.image ? (
                <img 
                  src={productPattern.image} 
                  alt="Product Photo" 
                  width="500" 
                />
              ) : (
                <ImagePlaceholder />
              )}
            </div>
          </Grid>
          <Grid size={6}>
            <div className={styles['price-wrapper']}>
              <MoneyDisplay amount={productPattern.price} />
            </div>

            <Divider />

            {(productPattern.sizeOpts.length > 1) && (
              <div>
                <div style={{marginTop: '30px'}}>
                <FormControl fullWidth>
                  <InputLabel id="size-select">Wybierz rozmiar</InputLabel>
                  <Select
                    labelId="size-select"
                    value={selectedSizeFromURL || ''}
                    label="Wybierz rozmiar"
                    onChange={handleSizeChoice}
                  >
                    {sizeOpts.map(opt => {
                      return (
                        <MenuItem value={opt.toLowerCase()}>{opt}</MenuItem>
                      )
                    })}
                  </Select>
                </FormControl>
              </div>

              <Divider />
            </div>
            )}

            {(productPattern.colorOpts.length > 1) && (
              <div>
                <div style={{marginTop: '30px'}}>
                  <FormControl fullWidth>
                    <InputLabel id="size-select">Wybierz kolor</InputLabel>
                    <Select
                      labelId="size-select"
                      value={selectedColorFromURL || ''}
                      label="Wybierz rozmiar"
                      onChange={handleColorChoice}
                    >
                      {colorOpts.map(opt => {
                        return (
                          <MenuItem value={opt}>{lang.t(opt)}</MenuItem>
                        )
                      })}
                    </Select>
                  </FormControl>
                </div>
                <Divider />
              </div>
            )}

            {!isStockLoading && (<ProductStock
              stock={stock}
              isStockLoading={isStockLoading}
              stockLoadingError={stockLoadingError}
            />)}

         {/*    <p>Materiał: {productPattern.material}</p>
            <p>{productPattern.description}</p>
            <p>Cena: {productPattern.price} zł</p>
            <p>Wybierz rozmiar:</p> */}
 {/*            <ToggleButtonGroup
              value={selectedSize}
              exclusive
              onClick={handleSizeChoice}
              aria-label="text alignment"
            >
              {JSON.parse(productPattern.sizes).map((sizeOpt) => (
                <ToggleButton key={sizeOpt} value={sizeOpt} aria-label={sizeOpt}>
                  {sizeOpt.toUpperCase()}
                </ToggleButton>
              ))}
            </ToggleButtonGroup> */}

{/*             <p>Wybierz kolor: {productPattern.defaultColor}</p>
 */}{/* 
            <ProductStock
              stock={stock}
              isStockLoading={isStockLoading}
              stockLoadingError={stockLoadingError}
            /> */}
          </Grid>
        </Grid>
      </Grid>)
      :
      (<Grid container spacing={2}>
        <Grid size={12} sx={{ textAlign: 'center' }}>
          <p>Nie znaleziono produktu o podanym numerze ID.</p>
        </Grid>
      </Grid>)
      }
    </div>

  )
}

export default ProductView