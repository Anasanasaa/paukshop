import React, { useContext, useEffect, useState } from 'react'
import Title from '../component/Title'
import { shopDataContext } from '../context/ShopContext'
import { useNavigate } from 'react-router-dom'
import { RiDeleteBin6Line } from "react-icons/ri";
import CartTotal from '../component/CartTotal';

function Cart() {

  const { products, currency, cartItem, updateQuantity } = useContext(shopDataContext)
  const [cartData, setCartData] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    const tempData = [];

    for (const items in cartItem) {
      for (const item in cartItem[items]) {
        if (cartItem[items][item] > 0) {
          // NEW ITEMS TOP PAR AAYENGE
          tempData.unshift({
            _id: items,
            size: item,
            quantity: cartItem[items][item],
          });
        }
      }
    }

    setCartData(tempData);
  }, [cartItem]);

  return (
    <div className="min-h-screen px-4 md:px-10 bg-gradient-to-l from-[#a29b92] to-[#254751] pt-[90px] pb-[120px]">

      <div className="text-center mb-8">
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      {/* CART ITEMS */}
      <div className="space-y-4">
        {
          cartData.map((item, index) => {
            const productData = products.find((product) => product._id === item._id);

            if (!productData) return null;

            return (
              <div key={index} className="bg-[#51808048] p-4 rounded-xl border">

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">

                  {/* LEFT */}
                  <div className="flex gap-4">
                    <img
                      className="w-[120px] h-[120px] md:w-[100px] md:h-[100px] rounded-md object-cover"
                      src={productData.image1}
                      alt=""
                    />

                    <div>
                      <p className="text-white text-lg md:text-xl">{productData.name}</p>

                      <div className="flex items-center gap-4 mt-2">
                        <p className="text-[#aaf4e7]">
                          {currency} {productData.price}
                        </p>

                        {item.size !== "default" && (
                          <p className="px-3 py-1 bg-[#518080b4] rounded border text-white">
                            {item.size}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* RIGHT */}
                  <div className="flex items-center gap-3">

                    <input
                      type="number"
                      min={1}
                      defaultValue={item.quantity}
                      className="w-[60px] px-2 py-1 text-white bg-[#518080b4] border rounded"
                      onChange={(e) =>
                        (e.target.value === '' || e.target.value === '0')
                          ? null
                          : updateQuantity(item._id, item.size, Number(e.target.value))
                      }
                    />

                    <RiDeleteBin6Line
                      className="text-[#9ff9f9] w-[24px] h-[24px] cursor-pointer"
                      onClick={() => updateQuantity(item._id, item.size, 0)}
                    />

                  </div>
                </div>
              </div>
            )
          })
        }
      </div>

      {/* TOTAL + CHECKOUT */}
      <div className="flex justify-center md:justify-end mt-12">
        <div className="w-full sm:w-[420px]">
          <CartTotal />

          <button
            className="w-full mt-4 bg-[#51808048] hover:bg-slate-500 py-3 rounded-xl text-white border"
            onClick={() => {
              if (cartData.length > 0) {
                navigate("/placeorder");
              } else {
                console.log("Your cart is empty!");
              }
            }}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>
      </div>

    </div>
  )
}

export default Cart