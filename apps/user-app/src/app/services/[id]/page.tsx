'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function ServiceDetailPage() {
    const params = useParams();
    const serviceId = params.id;

    const service = {
        id: serviceId,
        name: '专业保洁服务',
        description: '深度清洁，让您的家焕然一新。专业团队，优质服务，满意为止。',
        price: 150,
        originalPrice: 200,
        unit: '次',
        salesCount: 128,
        rating: 4.8,
        images: ['🏠', '🧹', '✨'],
        tags: ['深度清洁', '专业', '快速'],
        merchant: {
            name: '优质家政服务中心',
            rating: 4.8,
            location: '朝阳区建国路88号',
        },
        features: [
            '专业清洁工具',
            '环保清洁剂',
            '保险保障',
            '满意为止',
        ],
    };

    const reviews = [
        { user: '张**', rating: 5, comment: '非常专业，打扫得很干净！', date: '2024-12-10' },
        { user: '李**', rating: 5, comment: '服务态度好，价格实惠', date: '2024-12-08' },
        { user: '王**', rating: 4, comment: '总体不错，下次还会选择', date: '2024-12-05' },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* 顶部导航 */}
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex items-center justify-between">
                        <Link href="/services" className="flex items-center space-x-2">
                            <span className="text-2xl">←</span>
                            <span className="font-semibold">返回</span>
                        </Link>
                        <div className="flex space-x-4">
                            <button className="text-2xl">❤️</button>
                            <button className="text-2xl">🔗</button>
                        </div>
                    </div>
                </div>
            </header>

            {/* 服务图片轮播 */}
            <section className="bg-white">
                <div className="container mx-auto px-4 py-8">
                    <div className="flex justify-center space-x-4 text-8xl">
                        {service.images.map((img, index) => (
                            <div key={index}>{img}</div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 服务信息 */}
            <section className="bg-white mt-2 py-6">
                <div className="container mx-auto px-4">
                    <h1 className="text-2xl font-bold mb-2">{service.name}</h1>
                    <p className="text-gray-600 mb-4">{service.description}</p>

                    {/* 标签 */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {service.tags.map((tag, index) => (
                            <span key={index} className="badge bg-primary-100 text-primary-700">
                                {tag}
                            </span>
                        ))}
                    </div>

                    {/* 价格和销量 */}
                    <div className="flex items-end justify-between">
                        <div>
                            <div className="flex items-baseline space-x-2">
                                <span className="text-3xl font-bold text-primary-600">¥{service.price}</span>
                                <span className="text-gray-400 line-through">¥{service.originalPrice}</span>
                                <span className="text-sm text-gray-600">/{service.unit}</span>
                            </div>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                                <span>⭐ {service.rating}</span>
                                <span>已售 {service.salesCount}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 商家信息 */}
            <section className="bg-white mt-2 py-6">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                            <div className="text-4xl">🏪</div>
                            <div>
                                <h3 className="font-semibold">{service.merchant.name}</h3>
                                <p className="text-sm text-gray-600">⭐ {service.merchant.rating} | 📍 {service.merchant.location}</p>
                            </div>
                        </div>
                        <button className="text-primary-600 font-semibold">进店 →</button>
                    </div>
                </div>
            </section>

            {/* 服务特色 */}
            <section className="bg-white mt-2 py-6">
                <div className="container mx-auto px-4">
                    <h3 className="font-semibold text-lg mb-4">服务特色</h3>
                    <div className="grid grid-cols-2 gap-4">
                        {service.features.map((feature, index) => (
                            <div key={index} className="flex items-center space-x-2">
                                <span className="text-green-500">✓</span>
                                <span className="text-gray-700">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 用户评价 */}
            <section className="bg-white mt-2 py-6">
                <div className="container mx-auto px-4">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-semibold text-lg">用户评价</h3>
                        <button className="text-sm text-primary-600">查看全部 →</button>
                    </div>
                    <div className="space-y-4">
                        {reviews.map((review, index) => (
                            <div key={index} className="border-b border-gray-100 pb-4 last:border-0">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="font-semibold">{review.user}</span>
                                    <span className="text-yellow-500">{'⭐'.repeat(review.rating)}</span>
                                </div>
                                <p className="text-gray-700 text-sm mb-1">{review.comment}</p>
                                <p className="text-xs text-gray-400">{review.date}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 底部操作栏 */}
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-4">
                <div className="container mx-auto px-4">
                    <div className="flex items-center space-x-4">
                        <button className="flex-1 btn-secondary">咨询客服</button>
                        <button className="flex-1 btn-primary">立即预约</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
