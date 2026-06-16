## 1. 架构设计

```mermaid
graph TD
    UI["UI 层（React + Tailwind）"] --> STORE["状态管理（Zustand）"]
    STORE --> ENGINE["3D 引擎层（Three.js + R3F）"]
    ENGINE --> MODELS["模型生成层（程序化建模）"]
    ENGINE --> ANIM["动画系统（拆装/爆炸/循环）"]
    ENGINE --> INTERACT["交互系统（拖拽/磁吸/校验）"]
    STORE --> DATA["数据层（JSON Schema 驱动）"]
    DATA --> STRUCT["结构方案数据（殿堂/牌坊/亭）"]
    DATA --> JOINTS["榫卯构件数据（燕尾/馒头/箍头/斗拱）"]
    DATA --> QUIZ["测验题目数据"]
    DATA --> INFO["构件知识数据"]
```

## 2. 技术描述
- **前端框架**：React@18 + TypeScript + Vite
- **3D 引擎**：three@0.160 + @react-three/fiber@8 + @react-three/drei@9 + @react-three/postprocessing@2
- **样式**：tailwindcss@3
- **状态管理**：zustand@4
- **图标**：lucide-react
- **后端**：无（纯前端，所有数据本地 JSON）

## 3. 路由定义
| 路由 | 用途 |
|------|------|
| / | 主界面：3D 场景 + 控制面板 + 信息卡 + 测验入口 |

## 4. 目录结构与模块职责

```
src/
├── components/
│   ├── ui/                    # 通用 UI 组件
│   │   ├── InfoCard.tsx       # 构件信息卡
│   │   ├── ControlPanel.tsx   # 右侧控制栏
│   │   ├── SchemePanel.tsx    # 左侧方案面板
│   │   ├── TopBar.tsx         # 顶部工具栏
│   │   ├── QuizModal.tsx      # 测验弹窗
│   │   └── ShareCard.tsx      # 知识分享卡
│   └── scene/
│       ├── SceneRoot.tsx      # R3F Canvas 入口
│       ├── Lighting.tsx       # 灯光环境
│       ├── JointModel.tsx     # 单个榫卯/构件
│       ├── ExplosionGroup.tsx # 爆炸图分组
│       ├── DraggablePart.tsx  # 可拖拽构件
│       └── ClippingPlane.tsx  # 剖切平面
├── data/
│   ├── schemes/               # 建筑方案配置
│   │   ├── hall.ts            # 殿堂方案
│   │   ├── paifang.ts         # 牌坊方案
│   │   └── pavilion.ts        # 亭方案
│   ├── joints/                # 榫卯类型定义
│   │   ├── dovetail.ts        # 燕尾榫
│   │   ├── mantou.ts          # 馒头榫
│   │   ├── gutou.ts           # 箍头榫
│   │   └── dougong.ts         # 斗拱
│   ├── components/            # 构件知识数据
│   │   ├── column.ts          # 柱
│   │   ├── beam.ts            # 梁
│   │   ├── fang.ts            # 枋
│   │   ├── dou.ts             # 斗
│   │   └── gong.ts            # 拱
│   └── quiz/
│       └── questions.ts       # 测验题库
├── hooks/
│   ├── useAnimation.ts        # 拆装动画 Hook
│   ├── useDragAndSnap.ts      # 拖拽磁吸 Hook
│   ├── useValidation.ts       # 组合校验 Hook
│   ├── useClipping.ts         # 剖切控制 Hook
│   └── useQuiz.ts             # 测验逻辑 Hook
├── store/
│   ├── sceneStore.ts          # 3D 场景状态
│   ├── schemeStore.ts         # 方案/榫卯选择状态
│   └── quizStore.ts           # 测验与积分状态
├── types/
│   ├── joint.ts               # 榫卯/构件类型定义
│   ├── scheme.ts              # 方案类型定义
│   ├── animation.ts           # 动画类型定义
│   └── quiz.ts                # 测验类型定义
├── utils/
│   ├── geometry/              # 程序化几何体生成
│   │   ├── dovetailGeo.ts     # 燕尾榫几何
│   │   ├── mantouGeo.ts       # 馒头榫几何
│   │   ├── gutouGeo.ts        # 箍头榫几何
│   │   ├── dougongGeo.ts      # 斗拱几何
│   │   └── basicWoodGeo.ts    # 基础木构件（柱/梁/枋）
│   ├── woodMaterial.ts        # 木材 PBR 材质生成
│   ├── validation.ts          # 组合校验逻辑
│   └── screenshot.ts          # 截图导出工具
├── pages/
│   └── Main.tsx               # 主页面
├── App.tsx
├── main.tsx
└── index.css
```

## 5. 数据模型（拆装顺序与组合校验的数据驱动设计）

### 5.1 核心数据模型定义

```typescript
// 单个构件定义
interface JointPart {
  id: string;                    // 唯一标识
  name: string;                  // 中文名称
  type: 'column' | 'beam' | 'fang' | 'dou' | 'gong' | 'tenon' | 'mortise';
  geometry: GeometryConfig;      // 程序化几何参数
  material: WoodMaterialConfig;  // 材质参数
  assembledPosition: [number, number, number];  // 组装后位置
  assembledRotation: [number, number, number];  // 组装后旋转
  explodedOffset: [number, number, number];     // 爆炸后偏移
  snapTolerance: number;         // 磁吸容差
  connectsTo: string[];          // 连接的构件 ID
  infoId: string;                // 关联知识数据 ID
}

// 装配步骤
interface AssemblyStep {
  step: number;                  // 步骤序号
  partId: string;                // 对应构件 ID
  action: 'install' | 'remove';  // 安装或拆卸
  description: string;           // 步骤文字描述
  highlight: string[];           // 本步骤高亮的连接点
}

// 建筑/榫卯方案
interface Scheme {
  id: string;
  name: string;
  category: 'building' | 'joint'; // 古建或榫卯方案
  thumbnail: string;
  parts: JointPart[];
  assemblyOrder: AssemblyStep[];  // 安装顺序（拆卸顺序为其反向）
  disassemblyOrder: AssemblyStep[];
}

// 组合校验规则
interface ValidationRule {
  schemeId: string;
  // 必须前置完成的构件 ID 映射：key 为当前构件，value 为其依赖的前置构件
  prerequisites: Record<string, string[]>;
  // 磁吸检测点（构件间最近点对）
  snapPoints: Record<string, [number, number, number]>;
}
```

### 5.2 数据驱动扩展点

**新增一种榫卯类型：**
1. 在 `src/data/joints/` 下新建 `xxx.ts`，按 `JointPart` 结构定义构件
2. 在 `src/utils/geometry/` 下新建 `xxxGeo.ts` 实现程序化几何生成
3. 在 `src/data/schemes/` 中注册为可选方案
4. 在 `src/components/scene/JointModel.tsx` 的类型映射中添加对应渲染分支

**新增一种建筑方案：**
1. 在 `src/data/schemes/` 下新建 `xxx.ts`，按 `Scheme` 结构定义
2. 复用已有榫卯 `JointPart` 或新增自定义构件
3. 配置 `assemblyOrder` 定义安装步骤
4. 在 `src/store/schemeStore.ts` 的方案列表中注册

## 6. 组合校验算法说明

```typescript
// 校验当前安装顺序是否正确
function validateAssembly(
  currentPartId: string,
  installedParts: string[],
  rules: ValidationRule
): { valid: boolean; message?: string } {
  const prereqs = rules.prerequisites[currentPartId] || [];
  const missing = prereqs.filter(p => !installedParts.includes(p));
  if (missing.length > 0) {
    return {
      valid: false,
      message: `需先安装：${missing.map(id => getPartName(id)).join('、')}`
    };
  }
  return { valid: true };
}

// 磁吸归位检测
function checkSnapTarget(
  draggedPart: JointPart,
  worldPosition: Vector3,
  rules: ValidationRule
): { shouldSnap: boolean; snapPosition: [number, number, number] } {
  const target = rules.snapPoints[draggedPart.id];
  const dist = worldPosition.distanceTo(new Vector3(...target));
  if (dist < draggedPart.snapTolerance) {
    return { shouldSnap: true, snapPosition: target };
  }
  return { shouldSnap: false, snapPosition: [0, 0, 0] };
}
```
