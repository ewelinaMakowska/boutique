 export interface ThemeDataInterface {
  palette: {
    primary: { main: string },
    secondary: { main: string}
  }
 }

 const themeData: ThemeDataInterface = {
    palette: {
      primary: { main: '#8200ff' },
      secondary: { main: '#dc004e' },
    }
 }

 export const additionalData = {
  primaryHover: 'rgb(91, 0, 178)'
 }
 
 export default themeData

 