export type ShirtLogoPosition = 'chest' | 'back';
export type ShirtLogo = string;

export type LogoOffset = {
  left: number;
  top: number;
};

export const logoMoveLimit = 100;
export const defaultLogoOffset: LogoOffset = { left: 0, top: 0 };

export const logoFonts = {
  simple: { name: 'Không chân', family: 'Arial, sans-serif' },
  classic: { name: 'Có chân', family: 'Georgia, serif' },
  mono: { name: 'Máy đánh chữ', family: '"Courier New", monospace' },
};

export type LogoText = {
  content: string;
  color: string;
  font: keyof typeof logoFonts;
  size: number;
  bold: boolean;
};

export const logoTextLimit = 32;
export const minLogoTextSize = 50;
export const maxLogoTextSize = 150;
export const defaultLogoText: LogoText = {
  content: '',
  color: '#ffffff',
  font: 'simple',
  size: 100,
  bold: true,
};

export type ShirtLogos = {
  chest?: string;
  back?: string;
  chestSize?: number;
  backSize?: number;
  chestOffset?: LogoOffset;
  backOffset?: LogoOffset;
  chestText?: LogoText;
  backText?: LogoText;
  chestTurn?: number;
  backTurn?: number;
};

export const logoList = [
  { id: 'verde', name: 'Chữ VERDE' },
  { id: 'leaf', name: 'Chiếc lá' },
  { id: 'star', name: 'Ngôi sao' },
];

function validLogo(value: unknown) {
  if (value === undefined) return true;
  if (typeof value !== 'string') return false;
  return value.startsWith('data:image/png;base64,') || logoList.some(logo => logo.id === value);
}

function validSize(size: unknown) {
  return size === undefined || (typeof size === 'number' && size >= 40 && size <= 100);
}

function validOffset(value: unknown) {
  if (value === undefined) return true;
  if (!value || typeof value !== 'object') return false;
  const { left, top } = value as LogoOffset;
  return Number.isInteger(left) && Math.abs(left) <= logoMoveLimit
    && Number.isInteger(top) && Math.abs(top) <= logoMoveLimit;
}

function validText(value: unknown) {
  if (value === undefined) return true;
  if (!value || typeof value !== 'object') return false;
  const { content, color, font, size, bold } = value as LogoText;
  return typeof content === 'string' && content.length <= logoTextLimit
    && typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color)
    && typeof font === 'string' && Object.prototype.hasOwnProperty.call(logoFonts, font)
    && Number.isInteger(size) && size >= minLogoTextSize && size <= maxLogoTextSize
    && typeof bold === 'boolean';
}

function validTurn(value: unknown) {
  return value === undefined || (typeof value === 'number' && Number.isInteger(value) && Math.abs(value) <= 180);
}

export function isShirtLogos(value: unknown): value is ShirtLogos {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const logos = value as ShirtLogos;
  return validLogo(logos.chest) && validLogo(logos.back)
    && validSize(logos.chestSize) && validSize(logos.backSize)
    && validOffset(logos.chestOffset) && validOffset(logos.backOffset)
    && validText(logos.chestText) && validText(logos.backText)
    && validTurn(logos.chestTurn) && validTurn(logos.backTurn);
}

export function hasArtwork(logos: ShirtLogos, side: ShirtLogoPosition) {
  if (logos[side]) return true;
  const text = side === 'chest' ? logos.chestText : logos.backText;
  return Boolean(text?.content.trim());
}

function logoName(id: string) {
  const logo = logoList.find(item => item.id === id);
  return logo ? logo.name : 'Ảnh riêng';
}

export function formatLogoMove(value: number, negative: string, positive: string) {
  if (value === 0) return 'Mặc định';
  const direction = value < 0 ? negative : positive;
  return direction + ' ' + Math.abs(value) + '%';
}

function formatLogoOffset(offset = defaultLogoOffset) {
  const moves = [];
  if (offset.left) moves.push(formatLogoMove(offset.left, 'Trái', 'Phải'));
  if (offset.top) moves.push(formatLogoMove(offset.top, 'Lên', 'Xuống'));
  return moves.length ? ' · ' + moves.join(', ') : '';
}

export function formatShirtLogos(logos: ShirtLogos) {
  const names: string[] = [];

  function describeSide(label: string, logo?: string, text?: LogoText, size = 100, offset?: LogoOffset, turn = 0) {
    const parts = [];
    if (logo) parts.push(logoName(logo));
    if (text?.content.trim()) parts.push('“' + text.content.trim() + '”');
    if (parts.length) {
      const rotation = turn ? ' · Xoay ' + turn + '°' : '';
      names.push(label + ' · ' + parts.join(' + ') + ' ' + size + '%' + formatLogoOffset(offset) + rotation);
    }
  }

  describeSide('Ngực trái', logos.chest, logos.chestText, logos.chestSize, logos.chestOffset, logos.chestTurn);
  describeSide('Sau lưng', logos.back, logos.backText, logos.backSize, logos.backOffset, logos.backTurn);
  return names.join(' / ');
}

// Thu nhỏ ảnh trước khi lưu trong giỏ. Giữ tỉ lệ và nền trong suốt.
export async function readLogo(file: File) {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
    throw new Error('Chọn ảnh PNG, JPG hoặc WebP tối đa 5 MB.');
  }
  const image = await createImageBitmap(file);
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  const ratio = 256 / Math.max(image.width, image.height);
  const width = image.width * ratio;
  const height = image.height * ratio;
  context?.drawImage(image, (256 - width) / 2, (256 - height) / 2, width, height);
  image.close();
  if (!context) throw new Error('Không thể xử lý ảnh.');
  return canvas.toDataURL('image/png');
}
