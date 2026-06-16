import type { Scheme } from '../../types/scheme';

const dovetailScheme: Scheme = {
  id: 'dovetail',
  name: '燕尾榫',
  category: 'joint',
  description: '燕尾榫是中国传统榫卯结构中的一种经典榫卯形式，因其榫头呈燕尾形而得名。燕尾榫具有很强的抗拉扯能力，广泛应用于家具、建筑等领域，是榫卯结构中的代表作品。',
  thumbnail: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20traditional%20dovetail%20joint%20wooden%20structure%20mortise%20tenon&image_size=square',
  parts: [
    {
      id: 'dovetail-tenon',
      name: '燕尾榫头',
      type: 'tenon',
      jointType: 'dovetail',
      geometry: {
        type: 'dovetail-tenon',
        params: {
          width: 100,
          height: 60,
          depth: 80,
          angle: 15,
        },
      },
      material: {
        color: '#8B4513',
        roughness: 0.6,
        metalness: 0.1,
      },
      assembledPosition: [0, 0, 0],
      assembledRotation: [0, 0, 0],
      explodedOffset: [-80, 0, 0],
      snapTolerance: 5,
      connectsTo: ['dovetail-mortise'],
      infoId: 'dovetail-tenon-info',
    },
    {
      id: 'dovetail-mortise',
      name: '燕尾卯眼',
      type: 'mortise',
      jointType: 'dovetail',
      geometry: {
        type: 'dovetail-mortise',
        params: {
          width: 100,
          height: 60,
          depth: 80,
          angle: 15,
        },
      },
      material: {
        color: '#A0522D',
        roughness: 0.6,
        metalness: 0.1,
      },
      assembledPosition: [80, 0, 0],
      assembledRotation: [0, 0, 0],
      explodedOffset: [80, 0, 0],
      snapTolerance: 5,
      connectsTo: ['dovetail-tenon'],
      infoId: 'dovetail-mortise-info',
    },
  ],
  assemblyOrder: [
    {
      step: 1,
      partId: 'dovetail-mortise',
      action: 'install',
      description: '将卯眼构件放置在固定位置',
      highlight: ['dovetail-mortise'],
    },
    {
      step: 2,
      partId: 'dovetail-tenon',
      action: 'install',
      description: '将燕尾榫头沿水平方向插入卯眼',
      highlight: ['dovetail-tenon'],
    },
  ],
  validationRule: {
    schemeId: 'dovetail',
    prerequisites: {
      'dovetail-tenon': ['dovetail-mortise'],
    },
    snapPoints: {
      'dovetail-tenon': [80, 0, 0],
      'dovetail-mortise': [0, 0, 0],
    },
  },
};

export default dovetailScheme;
