export const shirtModels = [
  { id: 'custom-tshirt', name: 'Áo thun cổ tròn', priceValue: 149000 },
  { id: 'custom-polo', name: 'Áo polo', priceValue: 189000 },
  { id: 'custom-jacket', name: 'Áo khoác kéo khóa', priceValue: 450000 },
] as const;

export type ShirtModel = typeof shirtModels[number]['id'];

export function findShirtModel(id: unknown) {
  return shirtModels.find(model => model.id === id);
}
