'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ContributePage() {
    const [formData, setFormData] = useState({
        type: 'location',
        title: '',
        description: '',
        address: '',
        images: [],
    });

    const contributionTypes = [
        { id: 'location', name: '地点信息', icon: '📍', reward: 50 },
        { id: 'event', name: '活动集会', icon: '🎉', reward: 80 },
        { id: 'price', name: '物价信息', icon: '💰', reward: 30 },
        { id: 'service', name: '服务推荐', icon: '⭐', reward: 60 },
    ];

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: 提交到后端
        console.log('提交贡献:', formData);
        alert('提交成功！审核通过后将获得积分奖励');
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm">
                <div className="container mx-auto px-4 py-4">
                    <Link href="/map" className="flex items-center space-x-2">
                        <span className="text-2xl">←</span>
                        <h1 className="text-xl font-bold">数据贡献</h1>
                    </Link>
                </div>
            </header>

            {/* 贡献说明 */}
            <section className="container mx-auto px-4 py-6">
                <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">📝 完善本地数据</h2>
                            <p className="opacity-90">
                                帮助我们完善地图数据，让更多人受益
                            </p>
                        </div>
                        <div className="text-6xl">🎁</div>
                    </div>
                </div>
            </section>

            {/* 贡献类型选择 */}
            <section className="container mx-auto px-4 mb-6">
                <div className="card">
                    <h3 className="font-semibold text-lg mb-4">选择贡献类型</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {contributionTypes.map((type) => (
                            <button
                                key={type.id}
                                onClick={() => setFormData({ ...formData, type: type.id })}
                                className={`p-4 rounded-xl border-2 transition-all ${formData.type === type.id
                                        ? 'border-primary-500 bg-primary-50'
                                        : 'border-gray-200 hover:border-primary-300'
                                    }`}
                            >
                                <div className="text-4xl mb-2">{type.icon}</div>
                                <div className="font-semibold mb-1">{type.name}</div>
                                <div className="text-sm text-green-600">奖励 {type.reward} 积分</div>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* 贡献表单 */}
            <form onSubmit={handleSubmit} className="container mx-auto px-4 pb-6">
                <div className="card">
                    <h3 className="font-semibold text-lg mb-4">填写详细信息</h3>

                    <div className="space-y-4">
                        {/* 标题 */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">
                                标题 *
                            </label>
                            <input
                                type="text"
                                placeholder="例如：朝阳公园公共卫生间"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                className="input-field"
                                required
                            />
                        </div>

                        {/* 地址 */}
                        {formData.type === 'location' && (
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    详细地址 *
                                </label>
                                <input
                                    type="text"
                                    placeholder="请输入详细地址"
                                    value={formData.address}
                                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                    className="input-field"
                                    required
                                />
                                <button
                                    type="button"
                                    className="mt-2 text-sm text-primary-600 hover:underline"
                                >
                                    📍 使用当前位置
                                </button>
                            </div>
                        )}

                        {/* 描述 */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">
                                详细描述 *
                            </label>
                            <textarea
                                placeholder="请详细描述...（例如：营业时间、特色、注意事项等）"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                className="input-field"
                                rows={5}
                                required
                            />
                        </div>

                        {/* 上传图片 */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">
                                上传图片（最多3张）
                            </label>
                            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors cursor-pointer">
                                <div className="text-5xl mb-2">📷</div>
                                <p className="text-sm text-gray-600">点击上传图片</p>
                                <input type="file" multiple accept="image/*" className="hidden" />
                            </div>
                        </div>

                        {/* 提交按钮 */}
                        <button type="submit" className="w-full btn-primary">
                            提交贡献
                        </button>

                        {/* 说明 */}
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <p className="text-sm text-gray-700">
                                💡 提示：您的贡献将由管理员审核，审核通过后将自动发放积分奖励。请确保信息真实准确，虚假信息将被永久封禁。
                            </p>
                        </div>
                    </div>
                </div>
            </form>

            {/* 我的贡献记录 */}
            <section className="container mx-auto px-4 pb-6">
                <div className="card">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-lg">我的贡献</h3>
                        <Link href="/my-contributions" className="text-sm text-primary-600">
                            查看全部 →
                        </Link>
                    </div>
                    <div className="space-y-3">
                        {[
                            { title: '朝阳公园卫生间', status: '审核中', date: '2024-12-10' },
                            { title: '三里屯便利店', status: '已通过', date: '2024-12-08', points: 50 },
                        ].map((record, index) => (
                            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <div className="flex-1">
                                    <div className="font-semibold mb-1">{record.title}</div>
                                    <div className="text-sm text-gray-500">{record.date}</div>
                                </div>
                                <div className="text-right">
                                    {record.status === '已通过' ? (
                                        <div className="text-green-600 font-semibold">+{record.points}积分</div>
                                    ) : (
                                        <div className="text-yellow-600 font-semibold">{record.status}</div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
