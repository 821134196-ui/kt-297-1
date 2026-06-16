import type { Scheme } from '../../types/scheme';

const gutouScheme: Scheme = {
  id: 'gutou',
  name: '箍头榫',
  category: 'joint',
  description: '箍头榫是中国传统木结构建筑中重要的榫卯形式，主要用于柱头与额枋的连接。其特点是在柱头上做出榫头，将额枋端部做成箍头状卯口，扣合在柱头上，具有很强的结构稳定性和装饰性。',
  thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20traditional%20gutou%20joint%20wooden%20column%20head%20structure&image_size=square',
  parts: [
    {
      id: 'column-head',
      name: '柱头',
      type: 'column',
      jointType: 'gutou',
      geometry: {
        type: 'column-head',
        params: {
          radius: 30,
          height: 120,
          tenonWidth: 40,
          tenonHeight: 30,
        },
      },
      material: {
        color: '#8B4513',
        roughness: 0.6,
        metalness: 0.1,
      },
      assembledPosition: [0, 0, 0],
      assembledRotation: [0, 0, 0],
      explodedOffset: [0, -50, 0],
      snapTolerance: 5,
      connectsTo: ['fang-left', 'fang-right'],
      infoId: 'column-head-info',
    },
    {
      id: 'fang-left',
      name: '左箍头枋',
      type: 'fang',
      jointType: 'gutou',
      geometry: {
        type: 'gutou-mortise',
        params: {
          width: 45,
          height: 50,
          length: 120,
          mortiseWidth: 42,
          mortiseHeight: 32,
        },
      },
      material: {
        color: '#A0522D',
        roughness: 0.6,
        metalness: 0.1,
      },
      assembledPosition: [-80, 60, 0],
      assembledRotation: [0, 0, 0],
      explodedOffset: [-100, 40, 0],
      snapTolerance: 5,
      connectsTo: ['column-head'],
      infoId: 'fang-left-info',
    },
    {
      id: 'fang-right',
      name: '右箍头枋',
      type: 'fang',
      jointType: 'gutou',
      geometry: {
        type: 'gutou-mortise',
        params: {
          width: 45,
          height: 50,
          length: 120,
          mortiseWidth: 42,
          mortiseHeight: 32,
        },
      },
      material: {
        color: '#CD853F',
        roughness: 0.6,
        metalness: 0.1,
      },
      assembledPosition: [80, 60, 0],
      assembledRotation: [0, 0, 0],
      explodedOffset: [100, 40, 0],
      snapTolerance: 5,
      connectsTo: ['column-head'],
      infoId: 'fang-right-info',
    },
  ],
  assemblyOrder: [
    {
      step: 1,
      partId: 'column-head',
      action: 'install',
      description: '将柱子竖直放置在中心位置',
      highlight: ['column-head'],
    },
    {
      step: 2,
      partId: 'fang-left',
      action: 'install',
      description: '将左侧箍头枋从左侧水平推入柱头榫头',
      highlight: ['fang-left'],
    },
    {
      step: 3,
      partId: 'fang-right',
      action: 'install',
      description: '将右侧箍头枋从右侧水平推入柱头榫头',
      highlight: ['fang-right'],
    },
  ],
  validationRule: {
    schemeId: 'gutou',
    prerequisites: {
      'fang-left': ['column-head'],
      'fang-right': ['column-head'],
    },
    snapPoints: {
      'column-head': [0, 60, 0],
      'fang-left': [80, 0, 0],
      'fang-right': [-80, 0, 0],
    },
  },
};

export default gutouScheme;
