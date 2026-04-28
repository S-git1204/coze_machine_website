import type { Category, Product } from './types';

export const categories: Category[] = [
  {
    id: 'cnc',
    name: '数控机床',
    icon: '⚙️',
    description: '高精度数控加工中心，满足各种精密零部件加工需求'
  },
  {
    id: 'laser',
    name: '激光设备',
    icon: '⚡',
    description: '激光切割、焊接设备，高效精准的加工解决方案'
  },
  {
    id: 'robot',
    name: '工业机器人',
    icon: '🦾',
    description: '六轴机器人、协作机器人，赋能智能制造'
  },
  {
    id: 'assembly',
    name: '装配设备',
    icon: '🔧',
    description: '自动化装配线、检测设备，提升生产效率'
  },
  {
    id: 'logistics',
    name: '物流设备',
    icon: '🚜',
    description: 'AGV小车、输送系统，智能仓储物流解决方案'
  },
  {
    id: 'testing',
    name: '检测设备',
    icon: '📊',
    description: '精密测量仪器、质量检测系统'
  }
];

export const products: Product[] = [
  // 数控机床
  {
    id: 'cnc-001',
    name: 'HT-850 五轴加工中心',
    category: '数控机床',
    categoryId: 'cnc',
    image: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=600&h=400&fit=crop',
    description: '高端五轴联动加工中心，适用于航空、航天、汽车模具等领域。配备西门子840D数控系统，实现高精度、高效率加工。',
    specs: [
      { label: '工作台行程', value: '850×600×500mm' },
      { label: '主轴转速', value: '12000rpm' },
      { label: '定位精度', value: '0.005mm' },
      { label: '控制系统', value: '西门子840D' }
    ],
    features: [
      '五轴联动加工能力',
      '直线电机驱动',
      '高速高精度',
      '自动换刀系统'
    ],
    price: '面议',
    status: 'in-stock'
  },
  {
    id: 'cnc-002',
    name: 'HT-1060 数控铣床',
    category: '数控机床',
    categoryId: 'cnc',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=400&fit=crop',
    description: '经济型三轴数控铣床，适合中小批量零件加工。操作简便，性价比高。',
    specs: [
      { label: '工作台行程', value: '1000×600×500mm' },
      { label: '主轴转速', value: '8000rpm' },
      { label: '定位精度', value: '0.01mm' },
      { label: '控制系统', value: '发那科0i-MF' }
    ],
    features: [
      '三轴联动',
      '刚性攻丝',
      '断电记忆',
      'USB传输'
    ],
    price: '¥28万起',
    status: 'in-stock'
  },
  {
    id: 'cnc-003',
    name: 'HT-2000 数控车床',
    category: '数控机床',
    categoryId: 'cnc',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
    description: '高精度数控车床，适用于轴类、盘类零件的车削加工。',
    specs: [
      { label: '最大车削直径', value: '400mm' },
      { label: '最大车削长度', value: '1000mm' },
      { label: '主轴转速', value: '3000rpm' },
      { label: '控制系统', value: '广数 GSK980TDi' }
    ],
    features: [
      '自动送料',
      '在线检测',
      '恒线速切削',
      '斜床身设计'
    ],
    price: '¥18万起',
    status: 'in-stock'
  },

  // 激光设备
  {
    id: 'laser-001',
    name: 'HT-LASER 6020 光纤激光切割机',
    category: '激光设备',
    categoryId: 'laser',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop',
    description: '2000W光纤激光切割机，适用于金属板材的快速切割。切割速度快、切口光滑、热影响区小。',
    specs: [
      { label: '激光功率', value: '2000W' },
      { label: '切割幅面', value: '3000×1500mm' },
      { label: '定位精度', value: '0.03mm' },
      { label: '切割速度', value: '35m/min' }
    ],
    features: [
      '自动聚焦切割头',
      '交换工作台',
      '氮气/氧气切割',
      '智能切割系统'
    ],
    price: '¥45万起',
    status: 'in-stock'
  },
  {
    id: 'laser-002',
    name: 'HT-WELD 1500 激光焊接机',
    category: '激光设备',
    categoryId: 'laser',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=400&fit=crop',
    description: '手持式光纤激光焊接机，操作灵活，适用于各种金属材料的焊接。',
    specs: [
      { label: '激光功率', value: '1500W' },
      { label: '焊接深度', value: '0-5mm' },
      { label: '光纤长度', value: '10m' },
      { label: '冷却方式', value: '水冷' }
    ],
    features: [
      '手持式操作',
      '焊缝美观',
      '热影响区小',
      '操作简便'
    ],
    price: '¥8万起',
    status: 'in-stock'
  },
  {
    id: 'laser-003',
    name: 'HT-MARK 60W 激光打标机',
    category: '激光设备',
    categoryId: 'laser',
    image: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?w=600&h=400&fit=crop',
    description: '60W CO2激光打标机，适用于非金属材料的永久性标记。',
    specs: [
      { label: '激光功率', value: '60W' },
      { label: '打标幅面', value: '300×300mm' },
      { label: '打标速度', value: '7000mm/s' },
      { label: '最小线宽', value: '0.1mm' }
    ],
    features: [
      '高速打标',
      '无接触加工',
      '永久标记',
      '图形编辑软件'
    ],
    price: '¥3.5万起',
    status: 'in-stock'
  },

  // 工业机器人
  {
    id: 'robot-001',
    name: 'HT-ROBOT 6A165  六轴机器人',
    category: '工业机器人',
    categoryId: 'robot',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=600&h=400&fit=crop',
    description: '165kg负载六轴工业机器人，广泛应用于搬运、码垛、焊接、喷涂等场景。',
    specs: [
      { label: '负载能力', value: '165kg' },
      { label: '臂展', value: '2650mm' },
      { label: '重复精度', value: '±0.05mm' },
      { label: '防护等级', value: 'IP67' }
    ],
    features: [
      '高速运动',
      '高精度定位',
      '丰富接口',
      '易编程'
    ],
    price: '¥22万起',
    status: 'pre-order'
  },
  {
    id: 'robot-002',
    name: 'HT-COBOT 14 协作机器人',
    category: '工业机器人',
    categoryId: 'robot',
    image: 'https://images.unsplash.com/photo-1563206767-5b18f218e8de?w=600&h=400&fit=crop',
    description: '14kg负载协作机器人，无需安全围栏，可与人协同工作。',
    specs: [
      { label: '负载能力', value: '14kg' },
      { label: '臂展', value: '1850mm' },
      { label: '最高速度', value: '3m/s' },
      { label: '安全标准', value: 'ISO 10218-1' }
    ],
    features: [
      '人机协作',
      '拖拽示教',
      '安全停止',
      '灵活部署'
    ],
    price: '¥18万起',
    status: 'in-stock'
  },
  {
    id: 'robot-003',
    name: 'HT-SCARA 4A400 SCARA机器人',
    category: '工业机器人',
    categoryId: 'robot',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&h=400&fit=crop',
    description: '高速SCARA机器人，适用于电子行业的精密装配和搬运。',
    specs: [
      { label: '负载能力', value: '5kg' },
      { label: '臂展', value: '400mm' },
      { label: '循环时间', value: '0.4s' },
      { label: '重复精度', value: '±0.02mm' }
    ],
    features: [
      '超高速',
      '高精度',
      '体积小巧',
      '易于集成'
    ],
    price: '¥8万起',
    status: 'in-stock'
  },

  // 装配设备
  {
    id: 'assembly-001',
    name: 'HT-AUTO-LINE 智能装配线',
    category: '装配设备',
    categoryId: 'assembly',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&h=400&fit=crop',
    description: '定制化智能装配生产线，集成多种装配工艺，提升生产效率。',
    specs: [
      { label: '工位数', value: '可定制' },
      { label: '节拍时间', value: '可调节' },
      { label: '自动化程度', value: '≥90%' },
      { label: '良品率', value: '≥99.5%' }
    ],
    features: [
      '模块化设计',
      '柔性化生产',
      '数据采集',
      '远程监控'
    ],
    status: 'contact'
  },
  {
    id: 'assembly-002',
    name: 'HT-SCREW-12 自动螺丝机',
    category: '装配设备',
    categoryId: 'assembly',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
    description: '12轴自动螺丝机，实现多工位同时锁付，提高装配效率。',
    specs: [
      { label: '轴数', value: '12轴' },
      { label: '螺丝规格', value: 'M1-M8' },
      { label: '锁付速度', value: '0.8s/颗' },
      { label: '精度', value: '±0.02mm' }
    ],
    features: [
      '多轴联动',
      '漏料检测',
      '自动送钉',
      'CCD定位'
    ],
    price: '¥12万起',
    status: 'in-stock'
  },

  // 物流设备
  {
    id: 'logistics-001',
    name: 'HT-AGV-500 潜伏式AGV',
    category: '物流设备',
    categoryId: 'logistics',
    image: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?w=600&h=400&fit=crop',
    description: '500kg负载潜伏式AGV小车，实现物料自动搬运，降低人工成本。',
    specs: [
      { label: '负载能力', value: '500kg' },
      { label: '导航方式', value: '磁条/激光SLAM' },
      { label: '运行速度', value: '1.2m/s' },
      { label: '定位精度', value: '±10mm' }
    ],
    features: [
      '自动充电',
      '多层调度',
      '安全避障',
      'MES集成'
    ],
    price: '¥15万起',
    status: 'in-stock'
  },
  {
    id: 'logistics-002',
    name: 'HT-CONVEYOR 皮带输送线',
    category: '物流设备',
    categoryId: 'logistics',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
    description: '标准模块化皮带输送线，灵活组合，适应不同生产场景。',
    specs: [
      { label: '带宽', value: '300-1200mm' },
      { label: '线体长度', value: '可定制' },
      { label: '输送速度', value: '0.5-30m/min' },
      { label: '承重', value: '50kg/m' }
    ],
    features: [
      '模块化设计',
      '变频调速',
      '转弯/爬坡',
      '分拣功能'
    ],
    price: '¥800/m',
    status: 'in-stock'
  },

  // 检测设备
  {
    id: 'testing-001',
    name: 'HT-CMM 5015 三坐标测量机',
    category: '检测设备',
    categoryId: 'testing',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=600&h=400&fit=crop',
    description: '高精度三坐标测量机，用于复杂零部件的精密测量。',
    specs: [
      { label: '测量范围', value: '5000×1500×1000mm' },
      { label: '精度', value: '0.002mm' },
      { label: '探测系统', value: '雷尼绍' },
      { label: '软件', value: 'PC-DMIS' }
    ],
    features: [
      '高精度',
      '多功能',
      '自动化测量',
      '数据分析'
    ],
    price: '¥85万起',
    status: 'pre-order'
  },
  {
    id: 'testing-002',
    name: 'HT-VISION 视觉检测系统',
    category: '检测设备',
    categoryId: 'testing',
    image: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=600&h=400&fit=crop',
    description: '机器视觉检测系统，实现产品缺陷的自动识别和分拣。',
    specs: [
      { label: '分辨率', value: '2000万像素' },
      { label: '检测速度', value: '30pcs/s' },
      { label: '检测精度', value: '0.05mm' },
      { label: '光源', value: '可配置' }
    ],
    features: [
      'AI算法',
      '深度学习',
      '实时反馈',
      '数据追溯'
    ],
    price: '¥18万起',
    status: 'in-stock'
  }
];
