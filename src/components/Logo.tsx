/** Geçici yazı logo. Panelde Site ayarları > Logo yüklenince o kullanılır. */
export function TextLogo() {
  return (
    <svg viewBox="0 0 230 40" role="img" aria-label="Turkish Acoustic">
      <g fill="none" stroke="#e0261b" strokeWidth="3" strokeLinecap="round">
        <path d="M4 20h2" />
        <path d="M10 14v12" />
        <path d="M16 8v24" />
        <path d="M22 12v16" />
        <path d="M28 17v6" />
      </g>
      <text x="38" y="19" fontFamily="inherit" fontSize="15" fontWeight="800" letterSpacing="1.2" fill="currentColor">TURKISH</text>
      <text x="38" y="35" fontFamily="inherit" fontSize="15" fontWeight="500" letterSpacing="1.2" fill="currentColor">ACOUSTIC</text>
    </svg>
  )
}
