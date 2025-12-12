'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function SharePage() {
    const [copied, setCopied] = useState(false);

    const user = {
        inviteCode: 'ABC12345',
        invitedCount: 8,
        earnedPoints: 800,
    };

    const inviteRecords = [
        { user: '张**', date: '2024-12-10', points: 100, status: '已注册' },
        { user: '李**', date: '2024-12-08', points: 100, status: '已注册' },
        { user: '王**', date: '2024-12-05', points: 100, status: '已下单' },
    ];

    const handleCopy = () => {
        navigator.clipboard.writeText(`https://citylife.com/invite/${user.inviteCode}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <Link href="/profile" className="flex items-center space-x-2">
                        <span className="text-2xl">←</span>
                        <h1 className="text-xl font-bold">邀请好友</h1>
                    </Link>
                </div>
            </header>

            {/* 邀请奖励Banner */}
            <section className="container mx-auto px-4 py-6">
                <div className="bg-gradient-to-r from-pink-500 to-purple-500 rounded-2xl p-8 text-white shadow-xl">
                    <div className="text-center mb-6">
                        <div className="text-6xl mb-4">🎁</div>
                        <h2 className="text-3xl font-bold mb-2">邀请好友得奖励</h2>
                        <p className="text-lg opacity-90">
                            好友注册送100积分，下单再送50积分
                        </p>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-center">
                        <div className="glass rounded-lg p-4">
                            <div className="text-3xl font-bold mb-1">{user.invitedCount}</div>
                            <div className="text-sm opacity-80">已邀请</div>
                        </div>
                        <div className="glass rounded-lg p-4">
                            <div className="text-3xl font-bold mb-1">{user.earnedPoints}</div>
                            <div className="text-sm opacity-80">获得积分</div>
                        </div>
                        <div className="glass rounded-lg p-4">
                            <div className="text-3xl font-bold mb-1">∞</div>
                            <div className="text-sm opacity-80">无上限</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 邀请码卡片 */}
            <section className="container mx-auto px-4 mb-6">
                <div className="card">
                    <h3 className="font-semibold text-lg mb-4">我的专属邀请码</h3>
                    <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6 mb-4">
                        <div className="text-center">
                            <div className="text-4xl font-bold text-primary-600 mb-2 tracking-widest">
                                {user.inviteCode}
                            </div>
                            <p className="text-sm text-gray-600">好友注册时输入此邀请码</p>
                        </div>
                    </div>
                    <button
                        onClick={handleCopy}
                        className="w-full btn-primary"
                    >
                        {copied ? '✓ 已复制' : '📋 复制邀请链接'}
                    </button>
                </div>
            </section>

            {/* 分享方式 */}
            <section className="container mx-auto px-4 mb-6">
                <div className="card">
                    <h3 className="font-semibold text-lg mb-4">分享给好友</h3>
                    <div className="grid grid-cols-4 gap-4">
                        {[
                            { name: '微信', icon: '💬', color: 'bg-green-500' },
                            { name: 'QQ', icon: '🐧', color: 'bg-blue-500' },
                            { name: '微博', icon: '📱', color: 'bg-red-500' },
                            { name: '复制', icon: '📋', color: 'bg-gray-500' },
                        ].map((method, index) => (
                            <button
                                key={index}
                                className="flex flex-col items-center space-y-2 p-4 hover:bg-gray-50 rounded-xl transition-colors"
                            >
                                <div className={`w-12 h-12 ${method.color} rounded-full flex items-center justify-center text-2xl text-white`}>
                                    {method.icon}
                                </div>
                                <span className="text-sm text-gray-700">{method.name}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* 邀请记录 */}
            <section className="container mx-auto px-4 pb-6">
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-lg">邀请记录</h3>
                        <span className="text-sm text-gray-500">共{inviteRecords.length}人</span>
                    </div>
                    <div className="space-y-3">
                        {inviteRecords.map((record, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <div className="font-semibold mb-1">{record.user}</div>
                                    <div className="text-sm text-gray-500">{record.date}</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-green-600 font-semibold">+{record.points}积分</div>
                                    <div className="text-xs text-gray-500">{record.status}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 邀请规则 */}
            <section className="container mx-auto px-4 pb-6">
                <div className="card bg-yellow-50 border-2 border-yellow-200">
                    <h3 className="font-semibold text-lg mb-3">🎯 邀请规则</h3>
                    <ul className="space-y-2 text-sm text-gray-700">
                        <li>• 好友通过您的邀请码注册，您获得100积分</li>
                        <li>• 好友完成首单，您再获得50积分</li>
                        <li>• 邀请人数无上限，积分可累计</li>
                        <li>• 积分可用于兑换优惠券和礼品</li>
                        <li>• 严禁刷单，一经发现取消奖励</li>
                    </ul>
                </div>
            </section>
        </div>
    );
}
