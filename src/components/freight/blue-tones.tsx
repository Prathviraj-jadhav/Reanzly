export function BlueTones() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: "absolute" }}>
      <defs>
        <filter id="freight-blue" colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncR type="table" tableValues=".003 .014 .026 .055 .10 .17 .26 .39 .55 .74 .96" />
            <feFuncG type="table" tableValues=".026 .093 .18 .275 .38 .49 .605 .73 .84 .93 .99" />
            <feFuncB type="table" tableValues=".064 .19 .345 .515 .67 .81 .935 .99 1 1 1" />
          </feComponentTransfer>
        </filter>
      </defs>
    </svg>
  );
}
