'use client';

import Link from 'next/link';

export default function RewardsPage() {
    const user = {
        points: 580,
        level: 'SILVER',
    };

    const rewards = [
        { id: 1, name: '新人优惠券', type: 'COUPON', value: '5元', points: 0, stock: '无限', icon: '🎫', condition: '新用户专享' },
        { id: 2, name: '10元优惠券', type: 'COUPON', value: '10元', points: 500, stock: 234, icon: '🎟️', condition: '满50可用' },
        { id: 3, name: '铜牌徽章', type: 'BADGE', value: '铜牌', points: 100, stock: '无限', icon: '🥉', condition: '完成10个任务' },
        { id: 4, name: '20元优惠券', type: 'COUPON', value: '20元', points: 1000, stock: 89, icon: '🎁', condition: '满100可用' },
        { id: 5, name: '银牌徽章', type: 'BADGE', value: '银牌', points: 500, stock: '无限', icon: '🥈', condition: '累计500积分' },
        { id: 6, name: '50元优惠券', type: 'COUPON', value: '50元', points: 2000, stock: 23, icon: '💎', condition: '满200可用' },
    ];

    const myRewards = [
        { name: '5元优惠券', expireDate: '2024-12-31', used: false },
        { name: '10元优惠券', expireDate: '2024-12-25', used: false },
        { name: '铜牌徽章', expireDate: '永久', used: true },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-50">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center space-x-2">
                            <span className="text-2xl">←</span>
                            <h1 className="text-xl font-bold">奖励中心</h1>
                        </Link>
                        <Link href="/tasks" className="text-primary-600 font-semibold">
                            任务中心 →
                        </Link>
                    </div>
                </div>
            </header>

            {/* 用户积分卡片 */}
            <section className="container mx-auto px-4 py-6">
                <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl p-8 text-white shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <div className="text-sm opacity-90 mb-1">我的积分</div>
                            <div className="text-5xl font-bold">{user.points}</div>
                        </div>
                        <div className="text-6xl">💰</div>
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <div className="text-sm opacity-90">当前等级</div>
                            <div className="text-2xl font-bold">{user.level}</div>
                        </div>
                        <Link href="/tasks" className="glass px-6 py-3 rounded-lg font-semibold">
                            赚积分 →
                        </Link>
                    </div>
                </div>
            </section>

            {/* Tab切换 */}
            <section className="container mx-auto px-4 mb-4">
                <div className="bg-white rounded-xl p-1 flex">
                    <button className="flex-1 py-3 rounded-lg font-semibold bg-gradient-to-r from-primary-500 to-secondary-500 text-white">
                        兑换中心
                    </button>
                    <button className="flex-1 py-3 rounded-lg font-semibold text-gray-600">
                        我的奖励
                    </button>
                </div>
            </section>

            {/* 奖励列表 */}
            <main className="container mx-auto px-4 pb-6">
                <div className="grid md:grid-cols-2  gap-4">
                    {rewards.map((reward) => (
                        <div key={reward.id} className="card hover:scale-105 transition-transform">
                            <div className="flex items-start space-x-4">
                                <div className="text-5xl">{reward.icon}</div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-lg mb-1">{reward.name}</h3>
                                    <p className="text-sm text-gray-600 mb-2">{reward.condition}</p>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-2xl font-bold text-orange-500">
                                            {reward.points === 0 ? '免费' : `${reward.points}积分`}
                                        </span>
                                        <span className="text-sm text-gray-500">
                                            剩余: {reward.stock}
                                        </span>
                                    </div>
                                    <button
                                        className={`w-full py-2 rounded-lg font-semibold transition-all ${user.points >= reward.points
                                                ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-white hover:shadow-lg'
                                                : 'bg-gray-200 text-gray-500 cursor-not-allowed'
                                            }`}
                                        disabled={user.points < reward.points}
                                    >
                                        {user.points >= reward.points ? '立即兑换' : '积分不足'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* 兑换规则 */}
                <div className="card bg-blue-50 border-2 border-blue-200 mt-6">
                    <h3 className="font-semibold text-lg mb-3">💡 兑换规则</h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                        <li>• 积分可通过完成任务获得</li>
                        <li>• 优惠券有效期为30天，过期自动失效</li>
                        <li>• 徽章永久有效，可在个人中心展示</li>
                        <li>• 兑换后不可退换，请谨慎操作</li>
                        <li>• 每个奖励每日限兑一次</li>
                    </ul>
                </div>
            </main>
        </div>
    );
}
