import {
  collectionsData,
  newArrivalsData,
  trendingProductsData,
  benefitsData,
  CollectionItem,
  ProductItem,
  BenefitItem,
} from './homeData';

export interface HomePageData {
  collections: CollectionItem[];
  newArrivals: ProductItem[];
  trendingProducts: ProductItem[];
  benefits: BenefitItem[];
}

export function getHomePageData(): Promise<HomePageData> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve({
        collections: collectionsData,
        newArrivals: newArrivalsData,
        trendingProducts: trendingProductsData,
        benefits: benefitsData,
      });
    }, 400);
  });
}

export function getCollections(): Promise<CollectionItem[]> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(collectionsData);
    }, 300);
  });
}

export function getNewArrivals(): Promise<ProductItem[]> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(newArrivalsData);
    }, 300);
  });
}

export function getTrendingProducts(): Promise<ProductItem[]> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(trendingProductsData);
    }, 300);
  });
}

