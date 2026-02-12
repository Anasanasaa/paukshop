import React, { useContext, useEffect, useState } from 'react'
import { FaChevronRight, FaChevronDown } from "react-icons/fa";
import Title from '../component/Title';
import { shopDataContext } from '../context/ShopContext';
import Card from '../component/Card';

function Collections() {

  const [showFilter, setShowFilter] = useState(false)
  const { products, search, showSearch } = useContext(shopDataContext)
  const [filterProduct, setFilterProduct] = useState([])
  const [category, setCaterory] = useState([])
  const [subCategory, setSubCaterory] = useState([])
  const [sortType, SetSortType] = useState("relavent")

  const toggleCategory = (e) => {
    if (category.includes(e.target.value)) {
      setCaterory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setCaterory(prev => [...prev, e.target.value])
    }
  }

  const toggleSubCategory = (e) => {
    if (subCategory.includes(e.target.value)) {
      setSubCaterory(prev => prev.filter(item => item !== e.target.value))
    } else {
      setSubCaterory(prev => [...prev, e.target.value])
    }
  }

  const applyFilter = () => {
    let productCopy = products.slice()

    if (showSearch && search) {
      productCopy = productCopy.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
      )
    }

    if (category.length > 0) {
      productCopy = productCopy.filter(item =>
        category.includes(item.category)
      )
    }

    if (subCategory.length > 0) {
      productCopy = productCopy.filter(item =>
        subCategory.includes(item.subCategory)
      )
    }

    setFilterProduct(productCopy)
  }

  const sortProducts = () => {
    let fbCopy = filterProduct.slice()

    switch (sortType) {
      case 'low-high':
        setFilterProduct(fbCopy.sort((a, b) => a.price - b.price))
        break;

      case 'high-low':
        setFilterProduct(fbCopy.sort((a, b) => b.price - a.price))
        break;

      default:
        applyFilter()
        break;
    }
  }

  useEffect(() => {
    sortProducts()
  }, [sortType])

  useEffect(() => {
    setFilterProduct(products)
  }, [products])

  useEffect(() => {
    applyFilter()
  }, [category, subCategory, search, showSearch])

  return (
    <div className="min-h-screen bg-gradient-to-l from-[#688f8c] to-[#7f8d7e] pt-[70px] pb-[100px]">

      {/* MOBILE FILTER BUTTON */}
      <div className="md:hidden px-4 mb-3">
        <button
          onClick={() => setShowFilter(!showFilter)}
          className="w-full bg-slate-700 text-white py-3 rounded-lg flex justify-center items-center gap-2"
        >
          FILTERS
          {!showFilter ? <FaChevronRight /> : <FaChevronDown />}
        </button>
      </div>

      <div className="flex flex-col md:flex-row">

        {/* FILTER SIDEBAR */}
        <div className={`
          w-full md:w-[250px] bg-slate-700 text-[#aaf5fa] p-4
          ${showFilter ? "block" : "hidden"}
          md:block md:min-h-screen
        `}>

          <p className="text-lg font-semibold mb-3">CATEGORIES</p>

          <div className="space-y-2">
            <label><input type="checkbox" value={'Men'} onChange={toggleCategory} /> Men</label>
            <label><input type="checkbox" value={'Women'} onChange={toggleCategory} /> Women</label>
            <label><input type="checkbox" value={'Kids'} onChange={toggleCategory} /> Kids</label>
          </div>

          <p className="text-lg font-semibold mt-6 mb-3">SUB-CATEGORIES</p>

          <div className="space-y-2">
            <label><input type="checkbox" value={'TopWear'} onChange={toggleSubCategory} /> TopWear</label>
            <label><input type="checkbox" value={'BottomWear'} onChange={toggleSubCategory} /> BottomWear</label>
            <label><input type="checkbox" value={'WinterWear'} onChange={toggleSubCategory} /> WinterWear</label>
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-1 px-4 md:px-8">

          <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-3">
            <Title text1={"ALL"} text2={"COLLECTIONS"} />

            <select
              className="bg-slate-600 w-full md:w-[200px] h-[45px] px-3 text-white rounded-lg border"
              onChange={(e) => SetSortType(e.target.value)}
            >
              <option value="relavent">Sort By: Relavent</option>
              <option value="low-high">Low to High</option>
              <option value="high-low">High to Low</option>
            </select>
          </div>

          {/* PRODUCT GRID */}
          <div className="
            grid grid-cols-2
            sm:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
            gap-5
          ">
            {
              filterProduct.map((item, index) => (
                <Card
                  key={index}
                  id={item._id}
                  name={item.name}
                  price={item.price}
                  image={item.image1}
                />
              ))
            }
          </div>

        </div>
      </div>
    </div>
  )
}

export default Collections
