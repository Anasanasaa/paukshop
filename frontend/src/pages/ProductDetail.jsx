import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { shopDataContext } from '../context/ShopContext'
import { FaStar, FaStarHalfAlt } from "react-icons/fa";
import RelatedProduct from '../component/RelatedProduct';
import Loading from '../component/Loading';

function ProductDetail() {

  let { productId } = useParams()
  let { products, currency, addtoCart, loading } = useContext(shopDataContext)
  let [productData, setProductData] = useState(false)

  const [image, setImage] = useState('')
  const [size, setSize] = useState('')

  const fetchProductData = () => {
    products.forEach((item) => {
      if (item._id === productId) {
        setProductData(item)
        setImage(item.image1)
      }
    })
  }

  useEffect(() => {
    fetchProductData()
  }, [productId, products])

  return productData ? (
    <div className="bg-gradient-to-l from-[#141414] to-[#0c2025] pt-[90px] pb-[100px]">

      {/* MAIN SECTION */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* IMAGE SECTION */}
        <div className="flex flex-col md:flex-row gap-4">

          {/* THUMBNAILS */}
          <div className="flex md:flex-col gap-3">
            {[productData.image1, productData.image2, productData.image3, productData.image4]
              .filter(Boolean)
              .map((img, i) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setImage(img)}
                  className="w-[70px] h-[70px] object-cover rounded cursor-pointer border"
                />
              ))}
          </div>

          {/* MAIN IMAGE */}
          <div className="flex-1 border rounded-lg overflow-hidden">
            <img src={image} className="w-full object-cover" />
          </div>
        </div>

        {/* PRODUCT INFO */}
        <div className="text-white space-y-4">

          <h1 className="text-2xl md:text-3xl font-semibold">
            {productData.name}
          </h1>

          <div className="flex items-center gap-1">
            <FaStar className='fill-[#FFD700]' />
            <FaStar className='fill-[#FFD700]' />
            <FaStar className='fill-[#FFD700]' />
            <FaStar className='fill-[#FFD700]' />
            <FaStarHalfAlt className='fill-[#FFD700]' />
            <p>(124)</p>
          </div>

          <p className="text-2xl font-semibold">
            {currency} {productData.price}
          </p>

          <p className="text-gray-300">
            {productData.description}
          </p>

          {/* SIZE */}
          <div>
            <p className="font-semibold mb-2">Select Size</p>
            <div className="flex gap-2 flex-wrap">
              {productData.sizes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize(item)}
                  className={`px-4 py-2 border rounded
                  ${item === size ? 'bg-white text-black' : ''}`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* ADD TO CART */}
          <button
            className="bg-[#495b61c9] px-6 py-3 rounded-lg"
            onClick={() => addtoCart(productData._id, size)}
          >
            {loading ? <Loading /> : "Add to Cart"}
          </button>

          <div className="border-t border-gray-700 pt-3 text-sm text-gray-300">
            <p>100% Original Product</p>
            <p>Cash on delivery available</p>
            <p>Easy return within 7 days</p>
          </div>

        </div>
      </div>

      {/* RELATED PRODUCTS */}
      <div className="max-w-6xl mx-auto px-4 mt-12">
        <RelatedProduct
          category={productData.category}
          subCategory={productData.subCategory}
          currentProductId={productData._id}
        />
      </div>

    </div>
  ) : <div className="h-screen"></div>
}

export default ProductDetail