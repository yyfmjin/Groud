'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useState } from 'react';

export default function CityPage() {
    const params = useParams();
    const cityId = params.id;

    // 模拟城市数据
    const city = {
        id: cityId,
        name: '北京市',
        icon: '🏛️',
        profile: {
            population: 21540000,
            priceIndex: 120,
            avgRent: 5000,
            avgSalary: 12000,
            description: '首都，政治文化中心',
        },
    };

    const [activeTab, setActiveTab] = useState('services');

    return (
        <div className="min-h-screen bg-gray-50">
            {/* 顶部导航 */}
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center space-x-2">
                            <span className="text-2xl">←</span>
                            <span className="font-semibold">返回首页</span>
                        </Link>
                        <div className="flex items-center space-x-2">
                            <span className="text-3xl">{city.icon}</span>
                            <h1 className="text-xl font-bold">{city.name}</h1>
                        </div>
                    </div>
                </div>
            </header>

            {/* 城市Banner */}
            <section className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white py-12">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto">
                        <h2 className="text-4xl font-bold mb-6">{city.name}生活指南</h2>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="glass rounded-lg p-4">
                                <div className="text-sm opacity-80">人口</div>
                                <div className="text-2xl font-bold">{(city.profile.population / 10000).toFixed(0)}万</div>
                            </div>
                            <div className="glass rounded-lg p-4">
                                <div className="text-sm opacity-80">物价指数</div>
                                <div className="text-2xl font-bold">{city.profile.priceIndex}</div>
                            </div>
                            <div className="glass rounded-lg p-4">
                                <div className="text-sm opacity-80">平均租金</div>
                                <div className="text-2xl font-bold">¥{city.profile.avgRent}</div>
                            </div>
                            <div className="glass rounded-lg p-4">
                                <div className="text-sm opacity-80">平均工资</div>
                                <div className="text-2xl font-bold">¥{city.profile.avgSalary}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 标签页导航 */}
            <section className="bg-white border-b sticky top-14 z-40">
                <div className="container mx-auto px-4">
                    <div className="flex space-x-8">
                        {[
                            { id: 'services', label: '服务', icon: '🛍️' },
                            { id: 'locations', label: '地图', icon: '🗺️' },
                            { id: 'events', label: '活动', icon: '🎉' },
                            { id: 'guides', label: '攻略', icon: '📝' },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`py-4 px-2 border-b-2 transition-colors font-medium ${activeTab === tab.id
                                        ? 'border-primary-500 text-primary-600'
                                        : 'border-transparent text-gray-600 hover:text-primary-500'
                                    }`}
                            >
                                <span className="mr-2">{tab.icon}</span>
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* 主要内容 */}
            <main className="container mx-auto px-4 py-8">
                {activeTab === 'services' && (
                    <div>
                        <h3 className="text-2xl font-bold mb-6">热门服务</h3>
                        <div className="grid md:grid-cols-3 gap-6">
                            {[
                                { name: '专业保洁', price: 150, sales: 128, icon: '🧹' },
                                { name: '跑腿配送', price: 20, sales: 256, icon: '🏃' },
                                { name: '家电维修', price: 80, sales: 89, icon: '🔧' },
                            ].map((service, index) => (
                                <Link key={index} href={`/services/${index + 1}`}>
                                    <div className="card hover:scale-105 transition-transform cursor-pointer">
                                        <div className="text-5xl mb-3">{service.icon}</div>
                                        <h4 className="text-lg font-semibold mb-2">{service.name}</h4>
                                        <div className="flex items-center justify-between">
                                            <span className="text-2xl font-bold text-primary-600">¥{service.price}</span>
                                            <span className="text-sm text-gray-500">{service.sales}人已购</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'locations' && (
                    <div>
                        <h3 className="text-2xl font-bold mb-6">公共设施地图</h3>
                        <div className="grid md:grid-cols-4 gap-4 mb-6">
                            {[
                                { type: '厕所', icon: '🚻', count: 145 },
                                { type: '商店', icon: '🏪', count: 892 },
                                { type: '景点', icon: '🏛️', count: 67 },
                                { type: '医院', icon: '🏥', count: 234 },
                            ].map((item, index) => (
                                <div key={index} className="card text-center">
                                    <div className="text-4xl mb-2">{item.icon}</div>
                                    <div className="font-semibold">{item.type}</div>
                                    <div className="text-sm text-gray-500">{item.count}个</div>
                                </div>
                            ))}
                        </div>
                        <div className="bg-gray-200 rounded-xl aspect-video flex items-center justify-center">
                            <p className="text-gray-500">🗺️ 集成高德地图显示</p>
                        </div>
                    </div>
                )}

                {activeTab === 'events' && (
                    <div>
                        <h3 className="text-2xl font-bold mb-6">本地活动</h3>
                        <div className="space-y-4">
                            {[
                                { name: '朝阳区早市', time: '每周六 06:00-10:00', location: '朝阳公园东门' },
                                { name: '海淀书市', time: '每月第一周末', location: '中关村图书大厦' },
                            ].map((event, index) => (
                                <div key={index} className="card">
                                    <h4 className="font-semibold text-lg mb-2">🎪 {event.name}</h4>
                                    <p className="text-gray-600 text-sm">⏰ {event.time}</p>
                                    <p className="text-gray-600 text-sm">📍 {event.location}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'guides' && (
                    <div>
                        <h3 className="text-2xl font-bold mb-6">本地攻略</h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            {[
                                { title: '北京生活攻略：新手必看', views: 2341, author: '老北京' },
                                { title: '北京美食推荐TOP20', views: 1856, author: '吃货小王' },
                            ].map((guide, index) => (
                                <Link key={index} href={`/articles/${index + 1}`}>
                                    <div className="card hover:scale-105 transition-transform cursor-pointer">
                                        <h4 className="font-semibold text-lg mb-3">{guide.title}</h4>
                                        <div className="flex items-center justify-between text-sm text-gray-500">
                                            <span>👁️ {guide.views}</span>
                                            <span>✍️ {guide.author}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}
