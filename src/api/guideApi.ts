import {
  clothingSizeChartList,
  measureStepList,
  fabricItemList,
  type ClothingSizeChart,
  type MeasureStep,
  type FabricItem,
} from '@/mock/guideData';

export function getSizeCharts(): Promise<ClothingSizeChart[]> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(clothingSizeChartList);
    }, 250);
  });
}

export function getMeasureSteps(): Promise<MeasureStep[]> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(measureStepList);
    }, 250);
  });
}

export function getFabricList(): Promise<FabricItem[]> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(fabricItemList);
    }, 250);
  });
}
