'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function LoginPage() {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        phone: '',
        password: '',
        verifyCode: '',
        inviteCode: '',
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // TODO: 连接后端 API
        console.log('提交表单:', formData);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-8">
                    <Link href="/" className="inline-block">
                        <div className="text-6xl mb-4">🏙️</div>
                        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                            同城生活
                        </h1>
                    </Link>
                </div>

                {/* 登录/注册卡片 */}
                <div className="card">
                    {/* 切换按钮 */}
                    <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
                        <button
                            onClick={() => setIsLogin(true)}
                            className={`flex-1 py-2 rounded-md font-semibold transition-all ${isLogin
                                    ? 'bg-white shadow-md text-primary-600'
                                    : 'text-gray-600'
                                }`}
                        >
                            登录
                        </button>
                        <button
                            onClick={() => setIsLogin(false)}
                            className={`flex-1 py-2 rounded-md font-semibold transition-all ${!isLogin
                                    ? 'bg-white shadow-md text-primary-600'
                                    : 'text-gray-600'
                                }`}
                        >
                            注册
                        </button>
                    </div>

                    {/* 表单 */}
                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* 手机号 */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">
                                手机号
                            </label>
                            <input
                                type="tel"
                                placeholder="请输入手机号"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                className="input-field"
                                required
                            />
                        </div>

                        {/* 验证码（注册时显示） */}
                        {!isLogin && (
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    验证码
                                </label>
                                <div className="flex space-x-2">
                                    <input
                                        type="text"
                                        placeholder="请输入验证码"
                                        value={formData.verifyCode}
                                        onChange={(e) => setFormData({ ...formData, verifyCode: e.target.value })}
                                        className="input-field flex-1"
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="btn-secondary whitespace-nowrap px-4"
                                    >
                                        获取验证码
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500 mt-1">
                                    测试环境请使用: 123456
                                </p>
                            </div>
                        )}

                        {/* 密码 */}
                        <div>
                            <label className="block text-sm font-medium mb-2 text-gray-700">
                                密码
                            </label>
                            <input
                                type="password"
                                placeholder="请输入密码（6位以上）"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className="input-field"
                                required
                            />
                        </div>

                        {/* 邀请码（注册时显示） */}
                        {!isLogin && (
                            <div>
                                <label className="block text-sm font-medium mb-2 text-gray-700">
                                    邀请码（可选）
                                </label>
                                <input
                                    type="text"
                                    placeholder="请输入邀请码"
                                    value={formData.inviteCode}
                                    onChange={(e) => setFormData({ ...formData, inviteCode: e.target.value })}
                                    className="input-field"
                                />
                                <p className="text-xs text-gray-500 mt-1">
                                    填写邀请码可获得额外奖励
                                </p>
                            </div>
                        )}

                        {/* 提交按钮 */}
                        <button type="submit" className="w-full btn-primary">
                            {isLogin ? '登录' : '注册'}
                        </button>

                        {/* 其他选项 */}
                        {isLogin && (
                            <div className="text-center">
                                <a href="#" className="text-sm text-primary-600 hover:underline">
                                    忘记密码？
                                </a>
                            </div>
                        )}
                    </form>

                    {/* 第三方登录 */}
                    <div className="mt-6 pt-6 border-t border-gray-200">
                        <p className="text-center text-sm text-gray-600 mb-4">其他登录方式</p>
                        <div className="flex justify-center space-x-4">
                            <button className="w-12 h-12 rounded-full bg-green-500 text-white flex items-center justify-center hover:scale-110 transition-transform">
                                微
                            </button>
                            <button className="w-12 h-12 rounded-full bg-blue-500 text-white flex items-center justify-center hover:scale-110 transition-transform">
                                Q
                            </button>
                        </div>
                    </div>

                    {/* 用户协议 */}
                    <p className="text-xs text-center text-gray-500 mt-6">
                        {isLogin ? '登录' : '注册'}即表示同意
                        <a href="#" className="text-primary-600 hover:underline">《用户协议》</a>
                        和
                        <a href="#" className="text-primary-600 hover:underline">《隐私政策》</a>
                    </p>
                </div>
            </div>
        </div>
    );
}
