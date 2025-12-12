'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function MapPage() {
    const [selectedType, setSelectedType] = useState('all');

    const locationTypes = [
        { id: 'all', name: '全部', icon: '📍', count: 1234 },
        { id: 'toilet', name: '厕所', icon: '🚻', count: 145 },
        { id: 'shop', name: '商店', icon: '🏪', count: 892 },
        { id: 'restaurant', name: '餐厅', icon: '🍽️', count: 567 },
        { id: 'hospital', name: '医院', icon: '🏥', count: 234 },
        { id: 'attraction', name: '景点', icon: '🏛️', count: 67 },
    ];

    const nearbyLocations = [
        { id: 1, name: '公共卫生间（建国门站）', type: 'toilet', distance: 0.3, address: '建国门地铁站B口', rating: 4.5 },
        { id: 2, name: '便民超市', type: 'shop', distance: 0.5, address: '朝阳区建国路100号', rating: 4.7 },
        { id: 3, name: '故宫博物院', type: 'attraction', distance: 2.1, address: '东城区景山前街4号', rating: 4.9 },
        { id: 4, name: '协和医院', type: 'hospital', distance: 1.8, address: '东城区帅府园1号', rating: 4.8 },
    ];

    const getIcon = (type: string) => {
        const typeObj = locationTypes.find(t => t.id === type);
        return typeObj?.icon || '📍';
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center space-x-2">
                            <span className="text-2xl">←</span>
                            <h1 className="text-xl font-bold">附近地图</h1>
                        </Link>
                        <button className="text-primary-600 font-semibold">
                            🎯 定位
                        </button>
                    </div>
                </div>
            </header>

            {/* 地图容器 */}
            <section className="bg-white">
                <div className="w-full aspect-[16/10] bg-gradient-to-br from-blue-100 to-green-100 flex items-center justify-center relative">
                    <div className="text-center">
                        <div className="text-6xl mb-4">🗺️</div>
                        <p className="text-gray-600 font-semibold">集成高德地图</p>
                        <p className="text-sm text-gray-500 mt-2">显示附近的公共设施和服务</p>
                    </div>

                    {/* 模拟地图标记 */}
                    <div className="absolute top-1/4 left-1/3 text-4xl animate-bounce-light">📍</div>
                    <div className="absolute top-1/3 right-1/4 text-4xl">🏪</div>
                    <div className="absolute bottom-1/3 left-1/4 text-4xl">🚻</div>
                    <div className="absolute top-1/2 right-1/3 text-4xl">🍽️</div>
                </div>
            </section>

            {/* 类型筛选 */}
            <section className="bg-white border-b sticky top-16 z-40">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex overflow-x-auto space-x-4 scrollbar-hide">
                        {locationTypes.map((type) => (
                            <button
                                key={type.id}
                                onClick={() => setSelectedType(type.id)}
                                className={`flex flex-col items-center min-w-[60px] ${selectedType === type.id ? 'text-primary-600' : 'text-gray-600'
                                    }`}
                            >
                                <div className="text-2xl mb-1">{type.icon}</div>
                                <span className="text-xs font-medium">{type.name}</span>
                                <span className="text-xs text-gray-400">{type.count}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* 附近地点列表 */}
            <main className="container mx-auto px-4 py-6">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold">附近地点</h2>
                    <div className="text-sm text-gray-600">
                        <select className="border rounded px-2 py-1">
                            <option>距离排序</option>
                            <option>评分排序</option>
                            <option>热度排序</option>
                        </select>
                    </div>
                </div>

                <div className="space-y-3">
                    {nearbyLocations.map((location) => (
                        <div key={location.id} className="card">
                            <div className="flex items-start space-x-3">
                                <div className="text-4xl">{getIcon(location.type)}</div>
                                <div className="flex-1">
                                    <h3 className="font-semibold mb-1">{location.name}</h3>
                                    <p className="text-sm text-gray-600 mb-2">📍 {location.address}</p>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-primary-600 font-semibold">
                                            {location.distance}km
                                        </span>
                                        <span className="text-yellow-500">
                                            ⭐ {location.rating}
                                        </span>
                                    </div>
                                </div>
                                <button className="btn-primary text-sm px-4 py-2">
                                    导航
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 贡献入口 */}
                <div className="card bg-gradient-to-r from-primary-50 to-secondary-50 border-2 border-primary-200 mt-6">
                    <div className="text-center">
                        <div className="text-4xl mb-2">📝</div>
                        <h3 className="font-semibold mb-2">发现缺失的地点？</h3>
                        <p className="text-sm text-gray-600 mb-4">
                            帮助我们完善地图数据，获得积分奖励
                        </p>
                        <Link href="/contribute" className="btn-primary inline-block">
                            提交地点信息
                        </Link>
                    </div>
                </div>
            </main>

            <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </div>
    );
}
