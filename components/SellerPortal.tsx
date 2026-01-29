
import React, { useState } from 'react';
import { SHOPS, PRODUCTS } from '../data';

const SellerPortal: React.FC = () => {
  const [activeShopId, setActiveShopId] = useState(SHOPS[0].id);
  const activeShop = SHOPS.find(s => s.id === activeShopId);
  const shopProducts = PRODUCTS.filter(p => p.shopId === activeShopId);

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 border-b pb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Seller Dashboard</h1>
            <p className="text-gray-500 mt-1">Manage your shop and orders in Khanna</p>
          </div>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <button className="bg-orange-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-700 transition-colors">
              Add New Product
            </button>
            <button className="border border-gray-300 px-6 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
              View Sales Report
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <h3 className="text-lg font-semibold mb-4">Your Shops</h3>
              <div className="space-y-3">
                {SHOPS.slice(0, 2).map(shop => (
                  <button 
                    key={shop.id}
                    onClick={() => setActiveShopId(shop.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-all ${
                      activeShopId === shop.id ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-white border-gray-200 hover:border-orange-300'
                    }`}
                  >
                    <div className="font-medium">{shop.name}</div>
                    <div className="text-xs text-gray-500">{shop.address}</div>
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Quick Stats</h3>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                    <div className="text-2xl font-bold text-gray-900">₹45.2k</div>
                    <div className="text-xs text-gray-500">This Month Sales</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm">
                    <div className="text-2xl font-bold text-gray-900">24</div>
                    <div className="text-xs text-gray-500">Pending Orders</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center bg-gray-50">
                <h3 className="font-bold text-gray-800">Inventory Management - {activeShop?.name}</h3>
                <span className="text-sm text-gray-500">{shopProducts.length} Items Listed</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase">
                    <tr>
                      <th className="px-6 py-3">Product</th>
                      <th className="px-6 py-3">Price</th>
                      <th className="px-6 py-3">Category</th>
                      <th className="px-6 py-3">Stock Status</th>
                      <th className="px-6 py-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {shopProducts.map(product => (
                      <tr key={product.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center">
                            <img src={product.image} className="h-10 w-10 rounded object-cover mr-3" />
                            <div className="font-medium text-gray-900">{product.name}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">₹{product.price.toLocaleString()}</td>
                        <td className="px-6 py-4">
                          <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs font-medium">{product.category}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-green-600 text-xs font-medium flex items-center">
                            <span className="h-2 w-2 bg-green-500 rounded-full mr-2"></span>
                            In Stock
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button className="text-orange-600 hover:text-orange-900 text-sm font-medium mr-4">Edit</button>
                          <button className="text-red-600 hover:text-red-900 text-sm font-medium">Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8 bg-orange-600 rounded-2xl p-8 text-white relative overflow-hidden">
              <div className="relative z-10">
                <h2 className="text-2xl font-bold mb-2">Want to sell more?</h2>
                <p className="opacity-90 max-w-lg mb-6">Promote your shop to the top of search results in the Khanna region for just ₹500 per week.</p>
                <button className="bg-white text-orange-600 px-6 py-2 rounded-lg font-bold shadow-lg hover:bg-gray-100 transition-colors">
                  Upgrade to Premium
                </button>
              </div>
              <div className="absolute top-0 right-0 h-full w-1/3 bg-white/10 -skew-x-12 transform translate-x-10"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerPortal;
