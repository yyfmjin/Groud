'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function AdminDashboard() {
    const [activeMenu, setActiveMenu] = useState('dashboard');

    const stats = {
        totalUsers: 12580,
        totalMerchants: 856,
        todayOrders: 342,
        totalRevenue: 1258900,
    };

    const menuItems = [
        { id: 'dashboard', name: '仪表盘', icon: '📊' },
        { id: 'users', name: '用户管理', icon: '👥' },
        { id: 'merchants', name: '商家管理', icon: '🏪' },
        { id: 'services', name: '服务管理', icon: '🛍️' },
        { id: 'orders', name: '订单管理', icon: '📦' },
        { id: 'cities', name: '城市数据', icon: '🏙️' },
        { id: 'locations', name: '地图点位', icon: '📍' },
        { id: 'content', name: '内容审核', icon: '📝' },
        { id: 'tasks', name: '任务配置', icon: '🎯' },
        { id: 'settings', name: '系统设置', icon: '⚙️' },
    ];

    const pendingItems = [
        { type: '商家审核', count: 12 },
        { type: '内容审核', count: 28 },
        { type: '贡献审核', count: 45 },
        { type: '用户投诉', count: 7 },
    ];

    const recentActivities = [
        { time: '10:30', action: '新用户注册', user: '张**', detail: '来自北京' },
        { time: '10:15', action: '商家入驻申请', user: '优质家政', detail: '待审核' },
        { time: '09:45', action: '订单完成', user: '李**', detail: '¥150' },
        { time: '09:20', action: '用户贡献', user: '王**', detail: '提交地点信息' },
    ];

    return (
        <div className="flex min-h-screen bg-gray-100">
            {/* 侧边栏 */}
            <aside className="w-64 bg-gray-900 text-white flex flex-col">
                <div className="p-6 border-b border-gray-800">
                    <div className="flex items-center space-x-2">
                        <div className="text-3xl">⚙️</div>
                        <div>
                            <h1 className="text-xl font-bold">管理后台</h1>
                            <p className="text-xs text-gray-400">Admin Dashboard</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 p-4">
                    <ul className="space-y-2">
                        {menuItems.map((item) => (
                            <li key={item.id}>
                                <button
                                    onClick={() => setActiveMenu(item.id)}
                                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${activeMenu === item.id
                                            ? 'bg-primary-600 text-white'
                                            : 'text-gray-300 hover:bg-gray-800'
                                        }`}
                                >
                                    <span className="text-xl">{item.icon}</span>
                                    <span className="font-medium">{item.name}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="p-4 border-t border-gray-800">
                    <div className="flex items-center space-x-3 mb-3">
                        <div className="text-3xl">👤</div>
                        <div className="flex-1">
                            <div className="font-semibold">admin</div>
                            <div className="text-xs text-gray-400">超级管理员</div>
                        </div>
                    </div>
                    <button className="w-full py-2 bg-gray-800 rounded-lg text-sm hover:bg-gray-700 transition-colors">
                        退出登录
                    </button>
                </div>
            </aside>

            {/* 主内容区 */}
            <main className="flex-1 overflow-auto">
                {/* 顶部栏 */}
                <header className="bg-white shadow-sm">
                    <div className="px-8 py-4">
                        <div className="flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-gray-800">仪表盘</h2>
                            <div className="flex items-center space-x-4">
                                <button className="text-2xl relative">
                                    🔔
                                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                        92
                                    </span>
                                </button>
                                <div className="text-sm text-gray-600">
                                    {new Date().toLocaleDateString('zh-CN', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                </header>

                <div className="p-8">
                    {/* 统计卡片 */}
                    <section className="grid md:grid-cols-4 gap-6 mb-8">
                        <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-blue-500">
                            <div className="text-sm text-gray-600 mb-2">总用户数</div>
                            <div className="text-3xl font-bold text-blue-600 mb-1">{stats.totalUsers.toLocaleString()}</div>
                            <div className="text-xs text-green-600">↑ +12% 较上月</div>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-green-500">
                            <div className="text-sm text-gray-600 mb-2">入驻商家</div>
                            <div className="text-3xl font-bold text-green-600 mb-1">{stats.totalMerchants}</div>
                            <div className="text-xs text-green-600">↑ +8% 较上月</div>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-purple-500">
                            <div className="text-sm text-gray-600 mb-2">今日订单</div>
                            <div className="text-3xl font-bold text-purple-600 mb-1">{stats.todayOrders}</div>
                            <div className="text-xs text-gray-500">实时数据</div>
                        </div>
                        <div className="bg-white rounded-xl p-6 shadow-sm border-l-4 border-orange-500">
                            <div className="text-sm text-gray-600 mb-2">总收入</div>
                            <div className="text-3xl font-bold text-orange-600 mb-1">¥{(stats.totalRevenue / 10000).toFixed(1)}万</div>
                            <div className="text-xs text-green-600">↑ +15% 较上月</div>
                        </div>
                    </section>

                    {/* 待处理事项 */}
                    <section className="grid md:grid-cols-2 gap-6 mb-8">
                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h3 className="text-lg font-bold mb-4">待处理事项</h3>
                            <div className="space-y-3">
                                {pendingItems.map((item, index) => (
                                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                                        <span className="font-medium">{item.type}</span>
                                        <span className="badge bg-red-100 text-red-700">{item.count} 条</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-white rounded-xl p-6 shadow-sm">
                            <h3 className="text-lg font-bold mb-4">最近活动</h3>
                            <div className="space-y-3">
                                {recentActivities.map((activity, index) => (
                                    <div key={index} className="flex items-start space-x-3 pb-3 border-b last:border-0">
                                        <div className="text-xs text-gray-500 w-12">{activity.time}</div>
                                        <div className="flex-1">
                                            <div className="text-sm font-medium">{activity.action}</div>
                                            <div className="text-xs text-gray-500">{activity.user} · {activity.detail}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* 快速操作 */}
                    <section className="bg-white rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-bold mb-4">快速操作</h3>
                        <div className="grid md:grid-cols-5 gap-4">
                            {[
                                { name: '审核商家', icon: '✅', color: 'bg-blue-100 text-blue-700' },
                                { name: '审核内容', icon: '📝', color: 'bg-green-100 text-green-700' },
                                { name: '添加公告', icon: '📢', color: 'bg-purple-100 text-purple-700' },
                                { name: '数据导出', icon: '📊', color: 'bg-orange-100 text-orange-700' },
                                { name: '系统日志', icon: '📋', color: 'bg-gray-100 text-gray-700' },
                            ].map((action, index) => (
                                <button
                                    key={index}
                                    className={`p-4 rounded-lg ${action.color} hover:scale-105 transition-transform`}
                                >
                                    <div className="text-3xl mb-2">{action.icon}</div>
                                    <div className="font-semibold text-sm">{action.name}</div>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
