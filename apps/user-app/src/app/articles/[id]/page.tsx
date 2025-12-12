'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';

export default function ArticleDetailPage() {
    const params = useParams();

    const article = {
        id: params.id,
        title: '北京生活攻略：新手必看',
        author: '老北京',
        avatar: '👤',
        date: '2024-12-10',
        views: 2341,
        likes: 156,
        content: `
# 交通出行

北京的公共交通非常发达，地铁是最便捷的出行方式。

## 地铁
- 运营时间：一般5:00-23:00
- 票价：3-9元不等
- 建议：办理一卡通，可享受优惠

## 公交
- 覆盖范围广
- 票价便宜，一卡通打折
- 高峰期较拥挤

# 美食推荐

## 必吃美食
1. 北京烤鸭
2. 炸酱面
3. 豆汁儿
4. 卤煮

## 推荐餐厅
- 全聚德烤鸭
- 老北京炸酱面
- 护国寺小吃

# 住房建议

## 租房
- 五环内价格较高
- 建议选择地铁沿线
- 注意合同条款

## 买房
- 需要购房资格
- 关注学区房
- 考虑通勤距离

# 生活成本

- 餐饮：30-100元/天
- 交通：10-20元/天
- 住宿：2000-8000元/月

# 实用Tips

1. 下载北京一卡通APP
2. 关注天气，雾霾天戴口罩
3. 学会几句北京话
4. 周末去公园散步
    `.trim(),
        tags: ['北京', '攻略', '生活'],
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="container mx-auto px-4 py-3">
                    <div className="flex items-center justify-between">
                        <Link href="/articles" className="flex items-center space-x-2">
                            <span className="text-2xl">←</span>
                            <span className="font-semibold">返回</span>
                        </Link>
                        <div className="flex space-x-3">
                            <button className="text-2xl">❤️</button>
                            <button className="text-2xl">🔗</button>
                        </div>
                    </div>
                </div>
            </header>

            {/* 文章内容 */}
            <main className="container mx-auto px-4 py-6 max-w-3xl">
                {/* 标题 */}
                <h1 className="text-3xl font-bold mb-4">{article.title}</h1>

                {/* 作者信息 */}
                <div className="flex items-center justify-between mb-6 pb-6 border-b">
                    <div className="flex items-center space-x-3">
                        <div className="text-4xl">{article.avatar}</div>
                        <div>
                            <div className="font-semibold">{article.author}</div>
                            <div className="text-sm text-gray-500">{article.date}</div>
                        </div>
                    </div>
                    <button className="btn-primary text-sm px-4 py-2">
                        + 关注
                    </button>
                </div>

                {/* 文章正文 */}
                <article className="prose prose-lg max-w-none mb-8">
                    <div className="bg-white rounded-xl p-8 shadow-sm">
                        {article.content.split('\n').map((line, index) => {
                            if (line.startsWith('# ')) {
                                return <h1 key={index} className="text-2xl font-bold mt-8 mb-4">{line.slice(2)}</h1>;
                            } else if (line.startsWith('## ')) {
                                return <h2 key={index} className="text-xl font-bold mt-6 mb-3">{line.slice(3)}</h2>;
                            } else if (line.match(/^\d+\./)) {
                                return <li key={index} className="ml-6 mb-2">{line}</li>;
                            } else if (line.startsWith('- ')) {
                                return <li key={index} className="ml-6 mb-2">{line.slice(2)}</li>;
                            } else if (line.trim()) {
                                return <p key={index} className="mb-4 text-gray-700 leading-relaxed">{line}</p>;
                            }
                            return null;
                        })}
                    </div>
                </article>

                {/* 标签 */}
                <div className="flex flex-wrap gap-2 mb-6">
                    {article.tags.map((tag, index) => (
                        <span key={index} className="badge bg-primary-100 text-primary-700">
                            #{tag}
                        </span>
                    ))}
                </div>

                {/* 互动按钮 */}
                <div className="flex items-center justify-between mb-8 p-4 bg-white rounded-xl">
                    <div className="flex space-x-6">
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-red-500">
                            <span className="text-2xl">❤️</span>
                            <span>{article.likes}</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-primary-600">
                            <span className="text-2xl">💬</span>
                            <span>12</span>
                        </button>
                        <button className="flex items-center space-x-2 text-gray-600 hover:text-primary-600">
                            <span className="text-2xl">⭐</span>
                            <span>收藏</span>
                        </button>
                    </div>
                    <button className="btn-secondary">
                        分享
                    </button>
                </div>

                {/* 相关推荐 */}
                <section className="bg-white rounded-xl p-6 mb-6">
                    <h3 className="font-bold text-lg mb-4">相关推荐</h3>
                    <div className="space-y-3">
                        {['上海美食推荐TOP20', '成都周边游玩指南'].map((title, index) => (
                            <Link key={index} href={`/articles/${index + 2}`} className="block hover:bg-gray-50 p-3 rounded-lg transition-colors">
                                <div className="flex items-center space-x-3">
                                    <div className="text-3xl">📖</div>
                                    <div className="flex-1">
                                        <div className="font-semibold">{title}</div>
                                        <div className="text-sm text-gray-500">阅读更多 →</div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    );
}
