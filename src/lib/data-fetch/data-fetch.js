export const productData = async() => {
    const res = await fetch('http://localhost:3000/products.json')
    const data = await res.json();
    return data
}