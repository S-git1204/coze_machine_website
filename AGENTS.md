# 项目上下文

## 技术栈

- **核心**: Vite 7, TypeScript, Express
- **UI**: Tailwind CSS

## 目录结构

```
├── scripts/            # 构建与启动脚本
│   ├── build.sh        # 构建脚本
│   ├── dev.sh          # 开发环境启动脚本
│   ├── prepare.sh      # 预处理脚本
│   └── start.sh        # 生产环境启动脚本
├── server/             # 服务端逻辑
│   ├── routes/         # API 路由
│   ├── server.ts       # Express 服务入口
│   └── vite.ts         # Vite 中间件集成
├── src/                # 前端源码
│   ├── components/     # UI 组件
│   │   └── Header.ts   # 页头和页脚组件
│   ├── pages/          # 页面组件
│   │   ├── Home.ts     # 首页
│   │   ├── Products.ts # 产品列表页
│   │   ├── ProductDetail.ts # 产品详情页
│   │   ├── About.ts    # 关于我们页
│   │   └── Contact.ts # 联系我们页
│   ├── data.ts         # 产品数据
│   ├── types.ts        # TypeScript 类型定义
│   ├── router.ts       # 路由系统
│   ├── index.css       # 全局样式 (Tailwind CSS)
│   └── index.ts        # 客户端入口
├── index.html          # 入口 HTML
├── package.json        # 项目依赖管理
├── tsconfig.json       # TypeScript 配置
└── vite.config.ts      # Vite 配置
```

## 功能特性

- **首页**: 公司介绍、产品分类展示、热门产品推荐
- **产品中心**: 按分类筛选产品、产品卡片展示
- **产品详情**: 详细参数、特点、相关产品推荐
- **关于我们**: 公司介绍、发展历程、核心价值观、团队展示
- **联系我们**: 联系方式、在线留言表单

## 产品数据

产品数据存储在 `src/data.ts`，包含以下分类：
- 数控机床 (cnc)
- 激光设备 (laser)
- 工业机器人 (robot)
- 装配设备 (assembly)
- 物流设备 (logistics)
- 检测设备 (testing)

## 包管理规范

**仅允许使用 pnpm** 作为包管理器，**严禁使用 npm 或 yarn**。
**常用命令**：
- 安装依赖：`pnpm add <package>`
- 安装开发依赖：`pnpm add -D <package>`
- 安装所有依赖：`pnpm install`
- 移除依赖：`pnpm remove <package>`

## 开发规范

- 使用 Tailwind CSS 进行样式开发

### 编码规范

- 默认按 TypeScript `strict` 心智写代码；优先复用当前作用域已声明的变量、函数、类型和导入，禁止引用未声明标识符或拼错变量名。
- 禁止隐式 `any` 和 `as any`；函数参数、返回值、解构项、事件对象、Express `req`/`res`、`catch` 错误在使用前应有明确类型或先完成类型收窄，并清理未使用的变量和导入。
