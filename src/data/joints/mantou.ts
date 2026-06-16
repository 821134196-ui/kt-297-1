import type { Scheme } from '../../types/scheme';

const mantouScheme: Scheme = {
  id: 'mantou',
  name: '馒头榫',
  category: 'joint',
  description: '馒头榫是中国传统木结构建筑中常用的榫卯形式，因其榫头形状圆鼓如馒头而得名。主要用于柱梁连接，将梁头做成馒头状榫头，插入柱顶的卯眼中，具有良好的稳定性和承载能力。',
  thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20traditional%20mantou%20joint%20wooden%20column%20beam%20structure&image_size=square',
  parts: [
    {
      id: 'column-base',
      name: '柱身',
      type: 'column',
      jointType: 'mantou',
      geometry: {
        type: 'column-base',
        params: {
          radius: 30,
          height: 200,
        },
      },
      material: {
        color: '#8B4513',
        roughness: 0.6,
        metalness: 0.1,
      },
      assembledPosition: [0, 0, 0],
      assembledRotation: [0, 0, 0],
      explodedOffset: [0, -60, 0],
      snapTolerance: 5,
      connectsTo: ['beam-tenon'],
      infoId: 'column-base-info',
    },
    {
      id: 'beam-tenon',
      name: '梁头（馒头榫）',
      type: 'beam',
      jointType: 'mantou',
      geometry: {
        type: 'mantou-tenon',
        params: {
          width: 50,
          height: 40,
          length: 180,
          tenonRadius: 25,
          tenonHeight: 30,
        },
      },
      material: {
        color: '#A0522D',
        roughness: 0.6,
        metalness: 0.1,
      },
      assembledPosition: [0, 100, 0],
      assembledRotation: [0, 0, 0],
      explodedOffset: [0, 80, 0],
      snapTolerance: 5,
      connectsTo: ['column-base'],
      infoId: 'beam-tenon-info',
    },
  ],
  assemblyOrder: [
    {
      step: 1,
      partId: 'column-base',
      action: 'install',
      description: '将柱子竖直放置在基础位置',
      highlight: ['column-base'],
    },
    {
      step: 2,
      partId: 'beam-tenon',
      action: 'install',
      description: '将梁头的馒头榫对准柱顶卯眼，垂直向下插入',
      highlight: ['beam-tenon'],
    },
  ],
  validationRule: {
    schemeId: 'mantou',
    prerequisites: {
      'beam-tenon': ['column-base'],
    },
    snapPoints: {
      'column-base': [0, 100, 0],
      'beam-tenon': [0, 0, 0],
    },
  },
};

export default mantouScheme;
