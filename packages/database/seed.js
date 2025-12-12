const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 开始数据库填充...');

  // 创建管理员
  const admin = await prisma.admin.create({
    data: {
      username: 'admin',
      password: await bcrypt.hash('admin123', 10),
      name: '系统管理员',
      email: 'admin@citylife.com',
      role: 'super_admin',
      permissions: {
        all: true
      }
    }
  });
  console.log('✅ 创建管理员:', admin.username);

  // 创建城市数据
  const cities = await Promise.all([
    prisma.city.create({
      data: {
        name: '北京市',
        code: '110000',
        provinceCode: '110000',
        province: '北京市',
        level: 1,
        latitude: 39.9042,
        longitude: 116.4074,
        isHot: true,
        sortOrder: 1,
        profile: {
          create: {
            population: 21540000,
            priceIndex: 120,
            avgRent: 5000,
            avgSalary: 12000,
            description: '首都，政治文化中心',
            specialties: ['互联网', '金融', '文化创意'],
            attractions: ['故宫', '长城', '天安门']
          }
        }
      }
    }),
    prisma.city.create({
      data: {
        name: '上海市',
        code: '310000',
        provinceCode: '310000',
        province: '上海市',
        level: 1,
        latitude: 31.2304,
        longitude: 121.4737,
        isHot: true,
        sortOrder: 2,
        profile: {
          create: {
            population: 24280000,
            priceIndex: 125,
            avgRent: 5500,
            avgSalary: 13000,
            description: '国际大都市，经济金融中心',
            specialties: ['金融', '贸易', '制造业'],
            attractions: ['外滩', '东方明珠', '迪士尼']
          }
        }
      }
    }),
    prisma.city.create({
      data: {
        name: '广州市',
        code: '440100',
        provinceCode: '440000',
        province: '广东省',
        level: 1,
        latitude: 23.1291,
        longitude: 113.2644,
        isHot: true,
        sortOrder: 3,
        profile: {
          create: {
            population: 15300000,
            priceIndex: 110,
            avgRent: 3500,
            avgSalary: 9000,
            description: '华南中心城市',
            specialties: ['商贸', '物流', '制造业'],
            attractions: ['广州塔', '长隆', '沙面']
          }
        }
      }
    }),
    prisma.city.create({
      data: {
        name: '成都市',
        code: '510100',
        provinceCode: '510000',
        province: '四川省',
        level: 2,
        latitude: 30.5728,
        longitude: 104.0668,
        isHot: true,
        sortOrder: 4,
        profile: {
          create: {
            population: 16580000,
            priceIndex: 95,
            avgRent: 2500,
            avgSalary: 7500,
            description: '西南中心城市，休闲之都',
            specialties: ['电子信息', '旅游', '餐饮'],
            attractions: ['宽窄巷子', '大熊猫基地', '都江堰']
          }
        }
      }
    })
  ]);
  console.log(`✅ 创建 ${cities.length} 个城市`);

  // 创建服务分类
  const categories = await Promise.all([
    prisma.serviceCategory.create({
      data: {
        name: '家政服务',
        icon: '🏠',
        description: '保洁、月嫂、育儿嫂等家政服务',
        sortOrder: 1
      }
    }),
    prisma.serviceCategory.create({
      data: {
        name: '跑腿服务',
        icon: '🏃',
        description: '代买、代办、配送等跑腿服务',
        sortOrder: 2
      }
    }),
    prisma.serviceCategory.create({
      data: {
        name: '外卖配送',
        icon: '🍔',
        description: '美食外卖配送服务',
        sortOrder: 3
      }
    }),
    prisma.serviceCategory.create({
      data: {
        name: '上门维修',
        icon: '🔧',
        description: '家电维修、水电维修等',
        sortOrder: 4
      }
    }),
    prisma.serviceCategory.create({
      data: {
        name: '搬家服务',
        icon: '🚚',
        description: '专业搬家、搬运服务',
        sortOrder: 5
      }
    })
  ]);
  console.log(`✅ 创建 ${categories.length} 个服务分类`);

  // 创建一些测试用户
  const user = await prisma.user.create({
    data: {
      phone: '13800138000',
      password: await bcrypt.hash('123456', 10),
      nickname: '测试用户',
      level: 'SILVER',
      points: 500,
      inviteCode: 'TEST001',
      cityId: cities[0].id,
      isVerified: true
    }
  });
  console.log('✅ 创建测试用户:', user.nickname);

  // 创建商家
  const merchant = await prisma.merchant.create({
    data: {
      name: '优质家政服务中心',
      phone: '13900139000',
      description: '专业家政服务，20年经验',
      status: 'APPROVED',
      rating: 4.8,
      cityId: cities[0].id,
      address: '朝阳区建国路88号',
      latitude: 39.9042,
      longitude: 116.4074,
      openingHours: {
        weekday: '08:00-20:00',
        weekend: '09:00-18:00'
      }
    }
  });
  console.log('✅ 创建商家:', merchant.name);

  // 创建服务项目
  const service = await prisma.serviceItem.create({
    data: {
      categoryId: categories[0].id,
      merchantId: merchant.id,
      name: '专业保洁服务',
      description: '深度清洁，让您的家焕然一新',
      price: 150,
      originalPrice: 200,
      unit: '次',
      tags: ['深度清洁', '专业', '快速'],
      salesCount: 128,
      viewCount: 856
    }
  });
  console.log('✅ 创建服务项目:', service.name);

  // 创建地点数据
  const locations = await Promise.all([
    prisma.location.create({
      data: {
        cityId: cities[0].id,
        type: 'TOILET',
        name: '公共卫生间（建国门站）',
        address: '建国门地铁站B口',
        latitude: 39.9075,
        longitude: 116.4354,
        isVerified: true
      }
    }),
    prisma.location.create({
      data: {
        cityId: cities[0].id,
        type: 'SHOP',
        name: '便民超市',
        address: '朝阳区建国路100号',
        latitude: 39.9082,
        longitude: 116.4384,
        openingHours: {
          everyday: '06:00-23:00'
        },
        isVerified: true
      }
    }),
    prisma.location.create({
      data: {
        cityId: cities[0].id,
        type: 'ATTRACTION',
        name: '故宫博物院',
        address: '东城区景山前街4号',
        latitude: 39.9163,
        longitude: 116.3972,
        description: '世界文化遗产，明清皇宫',
        rating: 4.9,
        isVerified: true
      }
    })
  ]);
  console.log(`✅ 创建 ${locations.length} 个地点`);

  // 创建任务
  const tasks = await Promise.all([
    prisma.task.create({
      data: {
        type: 'DAILY',
        name: '每日签到',
        description: '每天登录即可完成',
        rewardPoints: 10,
        rewardType: 'points',
        requirement: { action: 'login' },
        maxTimes: 1,
        sortOrder: 1
      }
    }),
    prisma.task.create({
      data: {
        type: 'DAILY',
        name: '浏览服务',
        description: '浏览5个服务项目',
        rewardPoints: 20,
        rewardType: 'points',
        requirement: { action: 'view_service', count: 5 },
        maxTimes: 1,
        sortOrder: 2
      }
    }),
    prisma.task.create({
      data: {
        type: 'SHARE',
        name: '分享给好友',
        description: '邀请好友注册',
        rewardPoints: 100,
        rewardType: 'points',
        requirement: { action: 'invite', count: 1 },
        maxTimes: 10,
        sortOrder: 3
      }
    }),
    prisma.task.create({
      data: {
        type: 'NEWBIE',
        name: '完善个人资料',
        description: '填写昵称和头像',
        rewardPoints: 50,
        rewardType: 'points',
        requirement: { action: 'complete_profile' },
        maxTimes: 1,
        sortOrder: 4
      }
    }),
    prisma.task.create({
      data: {
        type: 'CONTRIBUTION',
        name: '提交数据贡献',
        description: '提交本地信息',
        rewardPoints: 80,
        rewardType: 'points',
        requirement: { action: 'submit_contribution' },
        maxTimes: 3,
        sortOrder: 5
      }
    })
  ]);
  console.log(`✅ 创建 ${tasks.length} 个任务`);

  // 创建奖励
  const rewards = await Promise.all([
    prisma.reward.create({
      data: {
        type: 'COUPON',
        name: '新人优惠券',
        description: '新用户专享5元优惠券',
        value: { amount: 5, minOrder: 20 },
        stock: 10000,
        condition: { userLevel: 'BRONZE' }
      }
    }),
    prisma.reward.create({
      data: {
        type: 'POINTS',
        name: '积分兑换',
        description: '500积分兑换10元优惠券',
        value: { couponAmount: 10 },
        condition: { minPoints: 500 }
      }
    })
  ]);
  console.log(`✅ 创建 ${rewards.length} 个奖励`);

  // 创建内容文章
  const content = await prisma.content.create({
    data: {
      authorId: user.id,
      cityId: cities[0].id,
      type: 'GUIDE',
      status: 'APPROVED',
      title: '北京生活攻略：新手必看',
      summary: '详细介绍北京生活的方方面面',
      content: '# 北京生活攻略\n\n## 交通出行\n...\n\n## 美食推荐\n...',
      tags: ['北京', '攻略', '生活'],
      viewCount: 2341,
      likeCount: 156,
      publishedAt: new Date()
    }
  });
  console.log('✅ 创建内容文章:', content.title);

  console.log('🎉 数据库填充完成！');
}

main()
  .catch((e) => {
    console.error('❌ 填充失败:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
