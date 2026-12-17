import { logoFonts, logoTextLimit, maxLogoTextSize, minLogoTextSize, type LogoText } from './shirtLogos';

type Props = {
  text: LogoText;
  onChange: (text: LogoText) => void;
};

export default function LogoTextEditor({ text, onChange }: Props) {
  return (
    <div className="logo-text-editor">
      <label>
        Nội dung chữ
        <input type="text" placeholder="Tên đội, tên công ty…" maxLength={logoTextLimit}
          value={text.content} onChange={event => onChange({ ...text, content: event.target.value })} />
      </label>
      {text.content.trim() && (
        <>
          <div className="design-row">
            <label>
              Kiểu chữ
              <select value={text.font}
                onChange={event => onChange({ ...text, font: event.target.value as LogoText['font'] })}>
                <option value="simple">{logoFonts.simple.name}</option>
                <option value="classic">{logoFonts.classic.name}</option>
                <option value="mono">{logoFonts.mono.name}</option>
              </select>
            </label>
            <label>Màu chữ <input type="color" value={text.color}
              onChange={event => onChange({ ...text, color: event.target.value })} /></label>
            <label><input type="checkbox" checked={text.bold}
              onChange={event => onChange({ ...text, bold: event.target.checked })} /> In đậm</label>
          </div>
          <label>
            Cỡ chữ · {text.size}%
            <input type="range" min={minLogoTextSize} max={maxLogoTextSize} value={text.size}
              aria-label="Cỡ chữ" onChange={event => onChange({ ...text, size: event.target.valueAsNumber })} />
          </label>
          <div>
            <button type="button" onClick={() => onChange({ ...text, content: '' })}>Xóa chữ</button>
          </div>
        </>
      )}
    </div>
  );
}
