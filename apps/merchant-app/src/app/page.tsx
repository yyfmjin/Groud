'use client';

import Link from 'next/link';

export default function MerchantDashboard() {
    const merchantStats = {
        todayOrders: 12,
        todayRevenue: 2450,
        monthOrders: 156,
        monthRevenue: 28900,
        rating: 4.8,
        serviceCount: 8,
    };

    const recentOrders = [
        { id: '202412120001', service: '专业保洁', customer: '张**', amount: 150, status: '待接单', time: '10:30' },
        { id: '202412120002', service: '跑腿配送', customer: '李**', amount: 20, status: '进行中', time: '09:15' },
        { id: '202412110089', service: '家电维修', customer: '王**', amount: 80, status: '已完成', time: '昨天' },
    ];

    const menuItems = [
        { name: '服务管理', icon: '🛍️', href: '/services', color: 'from-blue-500 to-cyan-500' },
        { name: '订单管理', icon: '📋', href: '/orders', color: 'from-purple-500 to-pink-500' },
        { name: '收入统计', icon: '💰', href: '/stats', color: 'from-green-500 to-teal-500' },
        { name: '店铺设置', icon: '⚙️', href: '/settings', color: 'from-orange-500 to-red-500' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="text-3xl">🏪</div>
                            <div>
                                <h1 className="text-xl font-bold">优质家政服务中心</h1>
                                <p className="text-sm text-gray-500">⭐ {merchantStats.rating} | 📦 {merchantStats.serviceCount}个服务</p>
                            </div>
                        </div>
                        <div className="flex space-x-3">
                            <button className="text-2xl relative">
                                🔔
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                    3
                                </span>
                            </button>
                            <Link href="/profile" className="text-2xl">👤</Link>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6">
                {/* 数据统计卡片 */}
                <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div className="card bg-gradient-to-br from-blue-50 to-blue-100">
                        <div className="text-sm text-gray-600 mb-1">今日订单</div>
                        <div className="text-3xl font-bold text-blue-600 mb-2">{merchantStats.todayOrders}</div>
                        <div className="text-xs text-gray-500">较昨日 +15%</div>
                    </div>
                    <div className="card bg-gradient-to-br from-green-50 to-green-100">
                        <div className="text-sm text-gray-600 mb-1">今日收入</div>
                        <div className="text-3xl font-bold text-green-600 mb-2">¥{merchantStats.todayRevenue}</div>
                        <div className="text-xs text-gray-500">较昨日 +8%</div>
                    </div>
                    <div className="card bg-gradient-to-br from-purple-50 to-purple-100">
                        <div className="text-sm text-gray-600 mb-1">本月订单</div>
                        <div className="text-3xl font-bold text-purple-600 mb-2">{merchantStats.monthOrders}</div>
                        <div className="text-xs text-gray-500">较上月 +22%</div>
                    </div>
                    <div className="card bg-gradient-to-br from-orange-50 to-orange-100">
                        <div className="text-sm text-gray-600 mb-1">本月收入</div>
                        <div className="text-3xl font-bold text-orange-600 mb-2">¥{merchantStats.monthRevenue}</div>
                        <div className="text-xs text-gray-500">较上月 +18%</div>
                    </div>
                </section>

                {/* 快捷功能 */}
                <section className="grid md:grid-cols-4 gap-4 mb-6">
                    {menuItems.map((item, index) => (
                        <Link key={index} href={item.href}>
                            <div className={`card hover:scale-105 transition-transform bg-gradient-to-br ${item.color} text-white`}>
                                <div className="text-5xl mb-3">{item.icon}</div>
                                <h3 className="font-bold text-lg">{item.name}</h3>
                            </div>
                        </Link>
                    ))}
                </section>

                {/* 最近订单 */}
                <section className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-bold">最近订单</h2>
                        <Link href="/orders" className="text-primary-600 font-semibold">
                            查看全部 →
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">订单号</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">服务</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">客户</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">金额</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">状态</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">时间</th>
                                    <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">操作</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {recentOrders.map((order) => (
                                    <tr key={order.id} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 text-sm">{order.id}</td>
                                        <td className="px-4 py-3 text-sm font-medium">{order.service}</td>
                                        <td className="px-4 py-3 text-sm">{order.customer}</td>
                                        <td className="px-4 py-3 text-sm font-semibold text-green-600">¥{order.amount}</td>
                                        <td className="px-4 py-3">
                                            <span className={`badge text-xs ${order.status === '待接单' ? 'bg-yellow-100 text-yellow-700' :
                                                    order.status === '进行中' ? 'bg-blue-100 text-blue-700' :
                                                        'bg-green-100 text-green-700'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-sm text-gray-500">{order.time}</td>
                                        <td className="px-4 py-3">
                                            {order.status === '待接单' && (
                                                <button className="text-sm text-primary-600 font-semibold hover:underline">
                                                    接单
                                                </button>
                                            )}
                                            {order.status === '进行中' && (
                                                <button className="text-sm text-green-600 font-semibold hover:underline">
                                                    完成
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}
