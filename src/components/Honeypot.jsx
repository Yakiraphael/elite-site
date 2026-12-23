// A field people never see or reach with the keyboard. Bots fill it in, which marks them as spam.
export default function Honeypot({ value, onChange }) {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clipPath: 'inset(50%)' }}>
      <input type="text" name="extra_details" tabIndex={-1} autoComplete="off"
        value={value} onChange={e => onChange(e.target.value)} />
    </div>
  );
}
