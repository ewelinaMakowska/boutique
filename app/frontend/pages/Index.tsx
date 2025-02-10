import { useEffect, useState } from "react"

const fetchProducts = async () => {
  console.log('pobieranie produktów')
  try {
    const res = await fetch("http://localhost:5000/api/products")
    console.log('pobrano', res)
    return await res.json()
  } catch (error) {
    console.error("❌ Błąd pobierania produktów:", error)
    return []
  }
}

const Home = () => {
  const [products, setProducts] = useState([])
  const [productsLoaded, setProductsLoaded] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getProducts = async () => {
      const data = await fetchProducts()
      setProducts(data)
      setProductsLoaded(data.length > 0)
      setLoading(false)
    }

    getProducts()
  }, [])

  if (loading) {
    return <div>Ładowanie produktów...</div>
  }

  if (!productsLoaded) {
    return <div>Wystąpił błąd</div>
  }

  return (
    <div className="flex items-center justify-center h-screen bg-gray-100">
      <h1 className="text-4xl font-bold text-blue-600">
        Hello, here are our products:
      </h1>
      <div>
        {products.map((product, index) => (
          <div key={index}>
            <img src={product.image} alt={product.name} width={100} />
            <h3>{product.name}</h3>
            <p>Cena: {product.price} zł</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home
