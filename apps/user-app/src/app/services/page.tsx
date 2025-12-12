'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ServicesPage() {
    const [selectedCategory, setSelectedCategory] = useState('all');

    const categories = [
        { id: 'all', name: '全部', icon: '📋' },
        { id: 'housekeeping', name: '家政服务', icon: '🏠' },
        { id: 'errand', name: '跑腿配送', icon: '🏃' },
        { id: 'food', name: '美食外卖', icon: '🍔' },
        { id: 'repair', name: '上门维修', icon: '🔧' },
        { id: 'moving', name: '搬家服务', icon: '🚚' },
    ];

    const services = [
        { id: 1, name: '专业保洁服务', price: 150, sales: 128, category: 'housekeeping', icon: '🧹', rating: 4.8 },
        { id: 2, name: '跑腿配送', price: 20, sales: 256, category: 'errand', icon: '🏃', rating: 4.9 },
        { id: 3, name: '家电维修', price: 80, sales: 89, category: 'repair', icon: '🔧', rating: 4.7 },
        { id: 4, name: '月嫂服务', price: 8800, sales: 45, category: 'housekeeping', icon: '👶', rating: 5.0 },
        { id: 5, name: '美食外卖', price: 35, sales: 567, category: 'food', icon: '🍱', rating: 4.6 },
        { id: 6, name: '搬家服务', price: 300, sales: 78, category: 'moving', icon: '📦', rating: 4.8 },
    ];

    const filteredServices = selectedCategory === 'all'
        ? services
        : services.filter(s => s.category === selectedCategory);

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center space-x-2">
                            <span className="text-2xl">←</span>
                            <h1 className="text-xl font-bold">服务分类</h1>
                        </Link>
                        <div className="flex space-x-3">
                            <button className="text-2xl">🔍</button>
                            <Link href="/cart" className="text-2xl relative">
                                🛒
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                    2
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* 分类导航 */}
            <section className="bg-white mb-2">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex overflow-x-auto space-x-4 pb-2 scrollbar-hide">
                        {categories.map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setSelectedCategory(cat.id)}
                                className={`flex flex-col items-center min-w-[70px] ${selectedCategory === cat.id ? 'text-primary-600' : 'text-gray-600'
                                    }`}
                            >
                                <div className={`text-3xl mb-1 transition-transform ${selectedCategory === cat.id ? 'scale-110' : ''
                                    }`}>
                                    {cat.icon}
                                </div>
                                <span className={`text-sm font-medium ${selectedCategory === cat.id ? 'font-bold' : ''
                                    }`}>
                                    {cat.name}
                                </span>
                                {selectedCategory === cat.id && (
                                    <div className="w-8 h-1 bg-primary-600 rounded-full mt-1"></div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* 筛选栏 */}
            <section className="bg-white mb-2">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex items-center space-x-4 text-sm">
                        <button className="text-gray-700">综合排序 ▼</button>
                        <button className="text-gray-700">价格 ▼</button>
                        <button className="text-gray-700">销量 ▼</button>
                        <button className="text-primary-600">筛选 🔽</button>
                    </div>
                </div>
            </section>

            {/* 服务列表 */}
            <main className="container mx-auto px-4 pb-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredServices.map((service) => (
                        <Link key={service.id} href={`/services/${service.id}`}>
                            <div className="card hover:scale-105 transition-transform cursor-pointer">
                                <div className="text-6xl mb-3 text-center">{service.icon}</div>
                                <h3 className="font-semibold text-lg mb-2">{service.name}</h3>
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-2xl font-bold text-primary-600">¥{service.price}</span>
                                    <span className="text-sm text-gray-500">⭐ {service.rating}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm text-gray-500">
                                    <span>{service.sales}人已购</span>
                                    <button className="btn-primary text-sm px-4 py-1">预约</button>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* 加载更多 */}
                <div className="text-center mt-6">
                    <button className="text-primary-600 font-semibold">
                        加载更多 ↓
                    </button>
                </div>
            </main>

            <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
        </div>
    );
}
