'use client';

import Link from 'next/link';

export default function ArticlesPage() {
    const articles = [
        {
            id: 1,
            title: '北京生活攻略：新手必看',
            summary: '详细介绍北京生活的方方面面，包括交通、美食、住房等实用信息',
            author: '老北京',
            views: 2341,
            likes: 156,
            cover: '📖',
            tags: ['北京', '攻略', '生活'],
            date: '2024-12-10',
        },
        {
            id: 2,
            title: '上海美食推荐TOP20',
            summary: '本地人推荐的上海特色美食，从小吃到大餐应有尽有',
            author: '吃货小王',
            views: 1856,
            likes: 203,
            cover: '🍜',
            tags: ['上海', '美食', '推荐'],
            date: '2024-12-08',
        },
        {
            id: 3,
            title: '成都周边游玩指南',
            summary: '周末出游好去处，带你发现成都周边的美景',
            author: '旅行达人',
            views: 1523,
            likes: 128,
            cover: '🏞️',
            tags: ['成都', '旅游', '周边'],
            date: '2024-12-05',
        },
    ];

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center justify-between">
                        <Link href="/" className="flex items-center space-x-2">
                            <span className="text-2xl">←</span>
                            <h1 className="text-xl font-bold">本地攻略</h1>
                        </Link>
                        <div className="flex space-x-3">
                            <button className="text-2xl">🔍</button>
                            <Link href="/contribute" className="btn-primary text-sm px-4 py-2">
                                ✍️ 写攻略
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* 分类标签 */}
            <section className="bg-white mb-2">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex space-x-3 overflow-x-auto scrollbar-hide">
                        {['全部', '美食', '旅游', '生活', '购物', '娱乐'].map((tag, index) => (
                            <button
                                key={index}
                                className={`badge px-4 py-2 whitespace-nowrap ${index === 0
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                    }`}
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* 推荐Banner */}
            <section className="bg-white mb-2">
                <div className="container mx-auto px-4 py-6">
                    <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-6 text-white">
                        <div className="flex items-center justify-between">
                            <div className="flex-1">
                                <h2 className="text-xl font-bold mb-2">📚 精选攻略</h2>
                                <p className="text-sm opacity-90 mb-3">真实用户分享，发现城市里的宝藏</p>
                                <button className="glass px-4 py-2 rounded-lg text-sm font-medium">
                                    查看更多 →
                                </button>
                            </div>
                            <div className="text-6xl">✨</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 攻略列表 */}
            <main className="container mx-auto px-4 pb-6">
                <div className="space-y-4">
                    {articles.map((article) => (
                        <Link key={article.id} href={`/articles/${article.id}`}>
                            <div className="card hover:scale-[1.02] transition-transform">
                                <div className="flex space-x-4">
                                    <div className="text-6xl flex-shrink-0">{article.cover}</div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-bold text-lg mb-2 line-clamp-2">
                                            {article.title}
                                        </h3>
                                        <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                                            {article.summary}
                                        </p>
                                        <div className="flex flex-wrap gap-2 mb-3">
                                            {article.tags.map((tag, idx) => (
                                                <span
                                                    key={idx}
                                                    className="badge bg-primary-50 text-primary-700 text-xs"
                                                >
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                        <div className="flex items-center justify-between text-sm text-gray-500">
                                            <span>✍️ {article.author}</span>
                                            <div className="flex items-center space-x-3">
                                                <span>👁️ {article.views}</span>
                                                <span>❤️ {article.likes}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* 加载更多 */}
                <div className="text-center mt-6">
                    <button className="btn-secondary">
                        加载更多 ↓
                    </button>
                </div>
            </main>

            <style jsx>{`
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
        </div>
    );
}
