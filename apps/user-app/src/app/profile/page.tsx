'use client';

import Link from 'next/link';

export default function ProfilePage() {
    const user = {
        nickname: '张三',
        phone: '138****8000',
        avatar: '👤',
        level: 'SILVER',
        points: 580,
        inviteCode: 'ABC12345',
    };

    const menuItems = [
        { icon: '📦', label: '我的订单', badge: 3, href: '/orders' },
        { icon: '❤️', label: '我的收藏', badge: 12, href: '/favorites' },
        { icon: '🎯', label: '任务中心', badge: '新', href: '/tasks' },
        { icon: '🎁', label: '奖励中心', href: '/rewards' },
        { icon: '📝', label: '我的攻略', href: '/my-articles' },
        { icon: '🤝', label: '邀请好友', href: '/share' },
        { icon: '📍', label: '收货地址', href: '/addresses' },
        { icon: '⚙️', label: '设置', href: '/settings' },
    ];

    const stats = [
        { label: '待付款', count: 1, icon: '💰' },
        { label: '待接单', count: 2, icon: '📋' },
        { label: '服务中', count: 0, icon: '🔧' },
        { label: '待评价', count: 1, icon: '⭐' },
    ];

    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            {/* 个人信息卡片 */}
            <div className="bg-gradient-to-r from-primary-500 to-secondary-500 text-white pt-12 pb-20">
                <div className="container mx-auto px-4">
                    <div className="flex items-center space-x-4 mb-6">
                        <div className="text-6xl">{user.avatar}</div>
                        <div className="flex-1">
                            <h2 className="text-2xl font-bold mb-1">{user.nickname}</h2>
                            <p className="text-sm opacity-90">{user.phone}</p>
                        </div>
                        <Link href="/profile/edit" className="glass px-4 py-2 rounded-lg text-sm font-medium">
                            编辑
                        </Link>
                    </div>

                    {/* 等级和积分 */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="glass rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold mb-1">{user.level}</div>
                            <div className="text-xs opacity-80">我的等级</div>
                        </div>
                        <div className="glass rounded-lg p-4 text-center">
                            <div className="text-2xl font-bold mb-1">{user.points}</div>
                            <div className="text-xs opacity-80">我的积分</div>
                        </div>
                        <div className="glass rounded-lg p-4 text-center">
                            <div className="text-sm font-bold mb-1">{user.inviteCode}</div>
                            <div className="text-xs opacity-80">邀请码</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 订单状态 */}
            <div className="container mx-auto px-4 -mt-12 mb-6">
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-lg">我的订单</h3>
                        <Link href="/orders" className="text-sm text-primary-600">
                            全部订单 →
                        </Link>
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                        {stats.map((stat, index) => (
                            <Link key={index} href="/orders" className="text-center">
                                <div className="text-3xl mb-2">{stat.icon}</div>
                                <div className="text-xs text-gray-600">{stat.label}</div>
                                {stat.count > 0 && (
                                    <div className="inline-block mt-1 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                                        {stat.count}
                                    </div>
                                )}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* 功能菜单 */}
            <div className="container mx-auto px-4">
                <div className="card">
                    <div className="grid grid-cols-4 gap-4">
                        {menuItems.map((item, index) => (
                            <Link key={index} href={item.href} className="text-center group">
                                <div className="text-3xl mb-2 group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </div>
                                <div className="text-xs text-gray-700 mb-1">{item.label}</div>
                                {item.badge && (
                                    <span className="inline-block bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                                        {item.badge}
                                    </span>
                                )}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* 快捷入口 */}
            <div className="container mx-auto px-4 mt-6">
                <div className="grid grid-cols-2 gap-4">
                    <Link href="/help" className="card text-center hover:scale-105 transition-transform">
                        <div className="text-4xl mb-2">❓</div>
                        <div className="font-semibold">帮助中心</div>
                    </Link>
                    <Link href="/feedback" className="card text-center hover:scale-105 transition-transform">
                        <div className="text-4xl mb-2">💬</div>
                        <div className="font-semibold">意见反馈</div>
                    </Link>
                </div>
            </div>

            {/* 退出登录 */}
            <div className="container mx-auto px-4 mt-6">
                <button className="w-full py-3 border-2 border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-100 transition-colors">
                    退出登录
                </button>
            </div>
        </div>
    );
}
