'use client';

import { useState } from 'react';
import Link from 'next/link';

const hotCities = [
    { id: 1, name: '北京', code: '110000', icon: '🏛️' },
    { id: 2, name: '上海', code: '310000', icon: '🌃' },
    { id: 3, name: '广州', code: '440100', icon: '🌴' },
    { id: 4, name: '成都', code: '510100', icon: '🐼' },
    { id: 5, name: '深圳', code: '440300', icon: '🏢' },
    { id: 6, name: '杭州', code: '330100', icon: '🌉' },
    { id: 7, name: '重庆', code: '500000', icon: '🌶️' },
    { id: 8, name: '西安', code: '610100', icon: '🏰' },
];

export default function HomePage() {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
            {/* 头部导航 */}
            <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <div className="text-3xl">🏙️</div>
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                                同城生活
                            </h1>
                        </div>
                        <nav className="hidden md:flex space-x-6">
                            <Link href="/services" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                                服务
                            </Link>
                            <Link href="/map" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                                地图
                            </Link>
                            <Link href="/articles" className="text-gray-700 hover:text-primary-600 transition-colors font-medium">
                                攻略
                            </Link>
                            <Link href="/auth/login" className="text-primary-600 hover:text-primary-700 transition-colors font-semibold">
                                登录
                            </Link>
                        </nav>
                    </div>
                </div>
            </header>

            {/* 主要内容 */}
            <main className="container mx-auto px-4 py-16">
                {/* Hero Section */}
                <section className="text-center mb-20 animate-fade-in">
                    <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                        <span className="bg-gradient-to-r from-primary-600 via-purple-600 to-secondary-600 bg-clip-text text-transparent">
                            发现你的城市
                        </span>
                        <br />
                        <span className="text-gray-800">本地生活一站式服务</span>
                    </h2>
                    <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
                        家政、跑腿、外卖、维修...海量本地服务，轻松一键下单
                    </p>

                    {/* 搜索框 */}
                    <div className="max-w-2xl mx-auto mb-16">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="搜索服务、商家、攻略..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full px-6 py-5 text-lg rounded-2xl border-2 border-gray-200 focus:border-primary-500 focus:outline-none shadow-lg transition-all"
                            />
                            <button className="absolute right-3 top-1/2 -translate-y-1/2 btn-primary">
                                🔍 搜索
                            </button>
                        </div>
                    </div>

                    {/* 快速入口 */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-16">
                        {[
                            { icon: '🏠', name: '家政服务', color: 'from-blue-500 to-cyan-500' },
                            { icon: '🏃', name: '跑腿配送', color: 'from-purple-500 to-pink-500' },
                            { icon: '🍔', name: '美食外卖', color: 'from-orange-500 to-red-500' },
                            { icon: '🔧', name: '上门维修', color: 'from-green-500 to-teal-500' },
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="card hover:scale-105 transition-transform cursor-pointer"
                            >
                                <div className={`text-5xl mb-3 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                                    {item.icon}
                                </div>
                                <p className="font-semibold text-gray-800">{item.name}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* 热门城市选择 */}
                <section className="animate-slide-up">
                    <h3 className="section-title text-center">选择你的城市</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
                        {hotCities.map((city) => (
                            <Link
                                key={city.id}
                                href={`/cities/${city.id}`}
                                className="group"
                            >
                                <div className="card text-center hover:scale-105 transition-transform cursor-pointer bg-gradient-to-br from-white to-gray-50">
                                    <div className="text-6xl mb-4 group-hover:animate-bounce-light">
                                        {city.icon}
                                    </div>
                                    <h4 className="text-2xl font-bold text-gray-800 mb-2">
                                        {city.name}
                                    </h4>
                                    <p className="text-sm text-gray-500">
                                        发现本地精彩
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* 特色功能 */}
                <section className="mt-20">
                    <h3 className="section-title text-center">平台特色</h3>
                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {[
                            {
                                icon: '🎯',
                                title: '任务中心',
                                desc: '完成任务领积分，兑换优惠券和礼品',
                                gradient: 'from-pink-500 to-rose-500',
                            },
                            {
                                icon: '🗺️',
                                title: '地图导航',
                                desc: '附近厕所、商店、景点一目了然',
                                gradient: 'from-blue-500 to-indigo-500',
                            },
                            {
                                icon: '📝',
                                title: '本地攻略',
                                desc: '真实用户分享，发现城市隐藏宝藏',
                                gradient: 'from-green-500 to-emerald-500',
                            },
                        ].map((feature, index) => (
                            <div key={index} className="card text-center group hover:scale-105 transition-transform">
                                <div className={`text-6xl mb-4 bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent group-hover:scale-110 transition-transform`}>
                                    {feature.icon}
                                </div>
                                <h4 className="text-xl font-bold mb-3">{feature.title}</h4>
                                <p className="text-gray-600">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            {/* 页脚 */}
            <footer className="bg-gray-900 text-white py-12 mt-20">
                <div className="container mx-auto px-4 text-center">
                    <div className="text-2xl mb-4">🏙️ 同城生活</div>
                    <p className="text-gray-400 mb-6">让本地生活更美好</p>
                    <div className="flex justify-center space-x-6 text-sm text-gray-500">
                        <a href="#" className="hover:text-white transition-colors">关于我们</a>
                        <a href="#" className="hover:text-white transition-colors">联系方式</a>
                        <a href="#" className="hover:text-white transition-colors">隐私政策</a>
                        <a href="#" className="hover:text-white transition-colors">用户协议</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
