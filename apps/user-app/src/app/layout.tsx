import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: '全国同城生活服务平台',
    description: '本地生活一站式服务平台，提供家政、跑腿、外卖等优质服务',
    keywords: '本地生活,同城服务,家政,跑腿,外卖',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="zh-CN">
            <body>{children}</body>
        </html>
    )
}
