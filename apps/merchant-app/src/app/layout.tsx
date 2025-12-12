import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: '商家后台 - 同城生活服务平台',
    description: '商家管理后台，管理服务、订单和收入',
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
