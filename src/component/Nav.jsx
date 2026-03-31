import { useState } from 'react'

export default function nav() {

    const phones = [

        { name: 'iPhone 15', brand: 'Apple', price: 80000, img: 'https://via.placeholder.com/200?text=Apple+iPhone' },
        { name: 'iPhone 14', brand: 'Apple', price: 70000, img: 'https://via.placeholder.com/200?text=Apple+iPhone' },
        { name: 'iPhone 13', brand: 'Apple', price: 60000, img: 'https://via.placeholder.com/200?text=Apple+iPhone' },
        { name: 'iPhone 12', brand: 'Apple', price: 50000, img: 'https://via.placeholder.com/200?text=Apple+iPhone' },

        { name: 'Galaxy S24', brand: 'Samsung', price: 82000, img: 'https://via.placeholder.com/200?text=Samsung+Galaxy' },
        { name: 'Galaxy S23', brand: 'Samsung', price: 75000, img: 'https://via.placeholder.com/200?text=Samsung+Galaxy' },
        { name: 'Galaxy S22', brand: 'Samsung', price: 68000, img: 'https://via.placeholder.com/200?text=Samsung+Galaxy' },
        { name: 'Galaxy A74', brand: 'Samsung', price: 42000, img: 'https://via.placeholder.com/200?text=Samsung+Galaxy' },
        { name: 'Galaxy A54', brand: 'Samsung', price: 35000, img: 'https://via.placeholder.com/200?text=Samsung+Galaxy' },

        { name: 'OnePlus 12', brand: 'OnePlus', price: 65000, img: 'https://via.placeholder.com/200?text=OnePlus' },
        { name: 'OnePlus 11', brand: 'OnePlus', price: 60000, img: 'https://via.placeholder.com/200?text=OnePlus' },
        { name: 'OnePlus Nord 3', brand: 'OnePlus', price: 35000, img: 'https://via.placeholder.com/200?text=OnePlus' },
        { name: 'OnePlus Nord CE 3', brand: 'OnePlus', price: 28000, img: 'https://via.placeholder.com/200?text=OnePlus' },

        { name: 'Pixel 8', brand: 'Google', price: 70000, img: 'https://via.placeholder.com/200?text=Google+Pixel' },
        { name: 'Pixel 7', brand: 'Google', price: 60000, img: 'https://via.placeholder.com/200?text=Google+Pixel' },
        { name: 'Pixel 6a', brand: 'Google', price: 35000, img: 'https://via.placeholder.com/200?text=Google+Pixel' },

        { name: 'Redmi Note 13', brand: 'Xiaomi', price: 20000, img: 'https://via.placeholder.com/200?text=Redmi' },
        { name: 'Redmi Note 12', brand: 'Xiaomi', price: 18000, img: 'https://via.placeholder.com/200?text=Redmi' },
        { name: 'Redmi 12', brand: 'Xiaomi', price: 14000, img: 'https://via.placeholder.com/200?text=Redmi' },
        { name: 'Mi 11X', brand: 'Xiaomi', price: 30000, img: 'https://via.placeholder.com/200?text=Xiaomi' },

        { name: 'Realme GT 6', brand: 'Realme', price: 32000, img: 'https://via.placeholder.com/200?text=Realme' },
        { name: 'Realme Narzo 60', brand: 'Realme', price: 18000, img: 'https://via.placeholder.com/200?text=Realme' },
        { name: 'Realme 11 Pro', brand: 'Realme', price: 24000, img: 'https://via.placeholder.com/200?text=Realme' },
        { name: 'Realme C55', brand: 'Realme', price: 12000, img: 'https://via.placeholder.com/200?text=Realme' },

        { name: 'Vivo X100', brand: 'Vivo', price: 65000, img: 'https://via.placeholder.com/200?text=Vivo' },
        { name: 'Vivo V29', brand: 'Vivo', price: 32000, img: 'https://via.placeholder.com/200?text=Vivo' },
        { name: 'Vivo Y200', brand: 'Vivo', price: 21000, img: 'https://via.placeholder.com/200?text=Vivo' },
        { name: 'Vivo Y100', brand: 'Vivo', price: 18000, img: 'https://via.placeholder.com/200?text=Vivo' },

        { name: 'Oppo Reno 11', brand: 'Oppo', price: 35000, img: 'https://via.placeholder.com/200?text=Oppo' },
        { name: 'Oppo F23', brand: 'Oppo', price: 25000, img: 'https://via.placeholder.com/200?text=Oppo' },
        { name: 'Oppo A78', brand: 'Oppo', price: 19000, img: 'https://via.placeholder.com/200?text=Oppo' },
        { name: 'Oppo A58', brand: 'Oppo', price: 15000, img: 'https://via.placeholder.com/200?text=Oppo' },

        { name: 'Nothing Phone 2', brand: 'Nothing', price: 40000, img: 'https://via.placeholder.com/200?text=Nothing' },
        { name: 'Nothing Phone 1', brand: 'Nothing', price: 32000, img: 'https://via.placeholder.com/200?text=Nothing' },

        { name: 'Moto Edge 40', brand: 'Motorola', price: 30000, img: 'https://via.placeholder.com/200?text=Motorola' },
        { name: 'Moto G84', brand: 'Motorola', price: 20000, img: 'https://via.placeholder.com/200?text=Motorola' },
        { name: 'Moto G73', brand: 'Motorola', price: 18000, img: 'https://via.placeholder.com/200?text=Motorola' },
        { name: 'Moto E13', brand: 'Motorola', price: 8000, img: 'https://via.placeholder.com/200?text=Motorola' },

        { name: 'Infinix Zero 30', brand: 'Infinix', price: 22000, img: 'https://via.placeholder.com/200?text=Infinix' },
        { name: 'Infinix Note 30', brand: 'Infinix', price: 15000, img: 'https://via.placeholder.com/200?text=Infinix' },
        { name: 'Infinix Smart 8', brand: 'Infinix', price: 9000, img: 'https://via.placeholder.com/200?text=Infinix' },

        { name: 'Tecno Phantom X2', brand: 'Tecno', price: 35000, img: 'https://via.placeholder.com/200?text=Tecno' },
        { name: 'Tecno Camon 20', brand: 'Tecno', price: 18000, img: 'https://via.placeholder.com/200?text=Tecno' },
        { name: 'Tecno Spark 10', brand: 'Tecno', price: 11000, img: 'https://via.placeholder.com/200?text=Tecno' },

        { name: 'Lava Agni 2', brand: 'Lava', price: 25000, img: 'https://via.placeholder.com/200?text=Lava' },
        { name: 'Lava Blaze 5G', brand: 'Lava', price: 12000, img: 'https://via.placeholder.com/200?text=Lava' },

        { name: 'Iqoo Neo 9', brand: 'Iqoo', price: 35000, img: 'https://via.placeholder.com/200?text=Iqoo' },
        { name: 'Iqoo Z7', brand: 'Iqoo', price: 18000, img: 'https://via.placeholder.com/200?text=Iqoo' },

        { name: 'Asus ROG Phone 7', brand: 'Asus', price: 75000, img: 'https://via.placeholder.com/200?text=Asus' },
        { name: 'Asus Zenfone 10', brand: 'Asus', price: 65000, img: 'https://via.placeholder.com/200?text=Asus' }

    ];

    const [Brand, setBrand] = useState(phones);

    const uniqueBrands = [...new Set(phones.map(phone => phone.brand))];

        



    return (
        <div className="min-h-screen bg-[#111] text-white">
            {/* Navbar Wrapper */}
            <nav style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "15px 30px",
                background: "#222",
                color: "white"
            }}>
                {/* Logo */}
                <h1 className="text-xl font-bold">📱 Phone Store</h1>


                <ul className="flex cursor-pointer gap-4">
                    {
                        uniqueBrands.map((b, i) => (
                            <li
                            className=" hover:text-blue-400 transition"
                                onClick={() => setBrand(phones.filter(({ brand }) => brand == b))}
                                key={i}
                            >
                                {b}
                            </li>
                        ))
                    }
                </ul>



                <div className="relative">
                <div>🛒 Cart</div>
                </div>
            </nav>

           
            <div className="flex flex-wrap justify-start items-center  gap-16 px-10 py-16">
                {Brand.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 shadow-lg hover:shadow-2xl hover:-translate-y-2 transition duration-300"
                    >
                        <img
                            src={item.img}
                            alt={item.name}
                            className="rounded-xl mb-4 h-45 w-50 object-cover"
                        />

                        <h3 className="text-lg font-semibold items-center-safe mb-1 mt-5">{item.name}</h3>
                        <p className="text-gray-300 text-sm mb-3 max-w-[200px]">{item.brand}</p>

                        <div className="flex items-center justify-between">
                            
                            <span className="font-bold text-green-400">₹{item.price}</span>
                            <button className="bg-blue-600 px-3 py-1 rounded-lg text-xs">View</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}