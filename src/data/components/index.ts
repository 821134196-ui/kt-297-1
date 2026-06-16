import type { ComponentInfo, PartType } from '../../types/joint';
import beam from './beam';
import column from './column';
import dou from './dou';
import fang from './fang';
import gong from './gong';

const componentInfoMap: Record<string, ComponentInfo> = {
  'info-beam': beam,
  'info-column': column,
  'info-dou': dou,
  'info-fang': fang,
  'info-gong': gong,
};

const baseInfo: ComponentInfo = {
  id: 'base',
  name: '台基',
  type: 'base',
  description: '台基是中国古建筑的基础部分，位于柱子下方，承受整座建筑的重量，并起到防潮、防腐、抬高建筑的作用。',
  function: '台基的主要功能是承重和防潮，将建筑的重量均匀传递到地基，同时抬高建筑以防止雨水浸泡和地面潮湿。台基也具有装饰和标识建筑等级的作用，不同等级的建筑台基高度、样式各不相同。',
  history: '台基的起源可追溯至新石器时代，仰韶文化遗址中已有夯土台基的遗迹。商周时期台基逐渐规整，周代形成了高台建筑的风尚。汉代台基样式丰富，出现了须弥座等形式。唐宋时期台基制度趋于完善，明清时期台基装饰愈加华丽，成为建筑等级的重要标志。',
  craft: '台基的制作通常采用夯土、砖石等材料。早期多为夯土台基，重要建筑外包砖石。台基由台明、阶条石、垂带等部分组成，各部分比例有严格规定。重要建筑的台基还会雕刻花纹、设置螭首等装饰构件，既美观又具有排水功能。',
};

const tenonInfo: ComponentInfo = {
  id: 'tenon',
  name: '榫头',
  type: 'tenon',
  description: '榫头是榫卯结构中凸出的部分，与卯眼配合实现构件的连接，是中国传统木作工艺的核心元素。',
  function: '榫头的主要功能是与卯眼配合，实现木构件之间的连接。不同形状的榫头具有不同的力学特性，如燕尾榫抗拉、馒头榫定位等。榫头的设计直接影响连接的牢固程度和耐久性。',
  history: '榫头的使用可追溯至新石器时代，河姆渡文化遗址中已发现简单的榫卯结构。商周时期榫卯技术逐渐成熟，出现了多种榫头形式。唐宋时期榫卯制作达到很高水平，明清时期榫卯工艺更加精细复杂，形成了完整的体系。',
  craft: '榫头的制作需经过选料、画线、锯割、刨光、修整等多道工序。榫头的尺寸要求精确，需与卯眼严密配合，做到"严丝合缝"。不同类型的榫头有不同的制作工艺，如燕尾榫需精确计算角度，馒头榫需做圆弧处理等。',
};

const mortiseInfo: ComponentInfo = {
  id: 'mortise',
  name: '卯件',
  type: 'mortise',
  description: '卯件是榫卯结构中凹进的部分，也称卯眼、卯口，与榫头配合实现构件的连接。',
  function: '卯件的主要功能是承接榫头，通过与榫头的精密配合实现木构件的牢固连接。卯眼的形状、深度、角度直接影响连接的强度和耐久性。不同类型的卯眼适用于不同的受力情况。',
  history: '卯眼的使用与榫头同步起源，新石器时代已有简单的卯眼工艺。商周时期卯眼制作逐渐规范，出现了多种形制。唐宋时期卯眼制作技术精湛，明清时期卯眼工艺更加成熟，与榫头的配合达到了极高的精度。',
  craft: '卯眼的制作需经过画线、凿刻、修整等工序。传统工艺中，卯眼多用凿子手工开凿，要求尺寸精确、内壁平整。卯眼的大小需与榫头精密配合，既要保证连接牢固，又要便于安装。重要建筑的卯眼还会做特殊处理以增强耐久性。',
};

componentInfoMap['info-base'] = baseInfo;
componentInfoMap['info-tenon'] = tenonInfo;
componentInfoMap['info-mortis'] = mortiseInfo;

export function getComponentInfo(infoId: string): ComponentInfo | undefined {
  return componentInfoMap[infoId];
}

export function getPartTypeName(type: PartType): string {
  const nameMap: Record<PartType, string> = {
    column: '柱子',
    beam: '梁枋',
    fang: '额枋',
    dou: '斗',
    gong: '拱',
    tenon: '榫头',
    mortise: '卯眼',
    base: '台基',
  };
  return nameMap[type] || type;
}

export default componentInfoMap;
