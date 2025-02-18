import Header from "./components/Header"

const Home = () => {
  return (
    <div>
      <Header />
      <div>
        homepage:
        sekcja nowości
        sekcja sukienki
        sekcja opinie
      </div>    
    </div>
  )
}

/* 
potrzebne informacje o:
- czy użytkownik jest zalogowany i jakie ma uprawnienia
- czy w koszyku są produkty i ile
*/

export default Home
