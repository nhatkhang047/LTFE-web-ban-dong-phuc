import type { CartItem } from '@/types/cart';
import { isShirtLogos, type ShirtLogos } from './shirtLogos';
import { findShirtModel, shirtModels, type ShirtModel } from './shirtModels';

export const shirtSizes = ['S', 'M', 'L', 'XL', 'XXL'] as const;
export type ShirtSize = typeof shirtSizes[number];
export type ShirtCounts = Record<ShirtSize, string>;

export type DesignDraft = {
  model: ShirtModel;
  color: string;
  logos: ShirtLogos;
  counts: ShirtCounts;
};

export const draftKey = 'verde-shirt-draft';
export const firstColor = '#365349';

export function newDesign(item?: CartItem): DesignDraft {
  const counts = { S: '', M: '', L: '', XL: '', XXL: '' };
  if (item) {
    const size = shirtSizes.find(size => size === item.size) ?? 'M';
    counts[size] = String(item.quantity);
  } else {
    counts.M = '1';
  }

  return {
    model: findShirtModel(item?.productId)?.id ?? shirtModels[0].id,
    color: item?.color || firstColor,
    logos: item?.shirtLogos ?? {},
    counts,
  };
}

export function loadDraft(): DesignDraft {
  try {
    const saved = window.localStorage.getItem(draftKey);
    if (saved) {
      const draft: Partial<DesignDraft> = JSON.parse(saved);
      const model = findShirtModel(draft?.model);
      if (model && typeof draft.color === 'string' && /^#[0-9a-f]{6}$/i.test(draft.color)
        && isShirtLogos(draft.logos) && draft.counts
        && shirtSizes.every(size => typeof draft.counts?.[size] === 'string')) {
        return { model: model.id, color: draft.color, logos: draft.logos, counts: draft.counts };
      }
    }
  } catch {
    // Trình duyệt có thể chặn bộ nhớ cục bộ.
  }
  return newDesign();
}
