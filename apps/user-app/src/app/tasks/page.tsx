'use client';

import Link from 'next/link';

export default function TasksPage() {
    const tasks = [
        {
            id: 1,
            type: 'DAILY',
            name: '每日签到',
            description: '每天登录即可完成',
            rewardPoints: 10,
            icon: '✅',
            completed: false,
        },
        {
            id: 2,
            type: 'DAILY',
            name: '浏览服务',
            description: '浏览5个服务项目',
            rewardPoints: 20,
            icon: '👀',
            completed: false,
            progress: 2,
            total: 5,
        },
        {
            id: 3,
            type: 'SHARE',
            name: '分享给好友',
            description: '邀请好友注册',
            rewardPoints: 100,
            icon: '🎁',
            completed: false,
        },
        {
            id: 4,
            type: 'NEWBIE',
            name: '完善个人资料',
            description: '填写昵称和头像',
            rewardPoints: 50,
            icon: '👤',
            completed: true,
        },
    ];

    const userStats = {
        level: 'SILVER',
        points: 580,
        completedToday: 1,
        totalCompleted: 15,
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center space-x-2">
                            <span className="text-2xl">←</span>
                            <h1 className="text-xl font-bold">任务中心</h1>
                        </Link>
                        <Link href="/rewards" className="text-primary-600 font-semibold">
                            奖励中心 →
                        </Link>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                {/* 用户统计 */}
                <div className="mb-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-white">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div className="text-center">
                            <div className="text-3xl font-bold mb-1">{userStats.level}</div>
                            <div className="text-sm opacity-80">当前等级</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold mb-1">{userStats.points}</div>
                            <div className="text-sm opacity-80">积分</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold mb-1">{userStats.completedToday}</div>
                            <div className="text-sm opacity-80">今日完成</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold mb-1">{userStats.totalCompleted}</div>
                            <div className="text-sm opacity-80">累计完成</div>
                        </div>
                    </div>
                </div>

                {/* 每日任务 */}
                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">📅 每日任务</h2>
                    <div className="space-y-4">
                        {tasks
                            .filter((task) => task.type === 'DAILY')
                            .map((task) => (
                                <div key={task.id} className="card">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-start space-x-4 flex-1">
                                            <div className="text-4xl">{task.icon}</div>
                                            <div className="flex-1">
                                                <h3 className="font-semibold text-lg mb-1">{task.name}</h3>
                                                <p className="text-gray-600 text-sm mb-2">{task.description}</p>
                                                {task.progress !== undefined && (
                                                    <div className="bg-gray-200 rounded-full h-2 w-full mb-2">
                                                        <div
                                                            className="bg-gradient-to-r from-primary-500 to-secondary-500 h-2 rounded-full transition-all"
                                                            style={{ width: `${(task.progress / task.total) * 100}%` }}
                                                        />
                                                    </div>
                                                )}
                                                <div className="flex items-center space-x-4 text-sm">
                                                    <span className="text-primary-600 font-semibold">
                                                        +{task.rewardPoints} 积分
                                                    </span>
                                                    {task.progress !== undefined && (
                                                        <span className="text-gray-500">
                                                            {task.progress}/{task.total}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                        {!task.completed ? (
                                            <button className="btn-primary">领取</button>
                                        ) : (
                                            <span className="text-green-500 font-semibold">✓ 已完成</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                    </div>
                </section>

                {/* 成长任务 */}
                <section className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">🎯 成长任务</h2>
                    <div className="space-y-4">
                        {tasks
                            .filter((task) => task.type === 'NEWBIE' || task.type === 'SHARE')
                            .map((task) => (
                                <div key={task.id} className="card">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-start space-x-4">
                                            <div className="text-4xl">{task.icon}</div>
                                            <div>
                                                <h3 className="font-semibold text-lg mb-1">{task.name}</h3>
                                                <p className="text-gray-600 text-sm mb-2">{task.description}</p>
                                                <span className="text-primary-600 font-semibold text-sm">
                                                    +{task.rewardPoints} 积分
                                                </span>
                                            </div>
                                        </div>
                                        {!task.completed ? (
                                            <button className="btn-secondary">去完成</button>
                                        ) : (
                                            <span className="text-green-500 font-semibold">✓ 已完成</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                    </div>
                </section>

                {/* 任务规则 */}
                <section className="card bg-blue-50 border-2 border-blue-200">
                    <h3 className="font-semibold text-lg mb-3">💡 任务规则</h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                        <li>• 每日任务每天0点刷新，记得按时完成</li>
                        <li>• 完成任务即可获得积分，可用于兑换优惠券</li>
                        <li>• 邀请好友注册可获得额外奖励</li>
                        <li>• 等级越高，可领取的奖励越丰富</li>
                    </ul>
                </section>
            </main>
        </div>
    );
}
