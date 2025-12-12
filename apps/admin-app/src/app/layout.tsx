import './globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
    title: '管理后台 - 同城生活服务平台',
    description: '系统管理后台',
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
