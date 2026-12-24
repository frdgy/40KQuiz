// Original vector art. Light comes from the upper left: B is lit bone, D is
// its shadow side, and so on for metal (M/N) and red (R/S).
const B = '#e9dcc3', D = '#a8977a', M = '#77736d', N = '#3f3c39', R = '#b3121d', S = '#6d0a12', K = '#0b0909', F = '#fff3d6';

const svg = (body) => `<svg viewBox="0 0 240 240" aria-hidden="true" focusable="false">${body}</svg>`;
const flame = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0C-13-10-9-24 0-40 9-24 13-10 0 0Z" fill="${R}"/><path d="M0-2C-7-9-5-18 0-28 5-18 7-9 0-2Z" fill="${F}"/></g>`;
const skull = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-46-8C-48-52-22-66 2-66 30-66 48-46 46-8 45 8 34 14 32 24L30 42H-28L-31 24C-33 12-45 8-46-8Z" fill="${B}"/>
  <path d="M2-66C30-66 48-46 46-8 45 8 34 14 32 24L30 42H8C22 14 34-30 2-66Z" fill="${D}"/>
  <path d="M-35-6C-34-20-10-20-8-6-7 8-16 12-23 11-31 10-36 4-35-6Z" fill="${K}"/><circle cx="21" cy="-4" r="15" fill="${N}"/><circle cx="21" cy="-4" r="9" fill="${R}"/><circle cx="18" cy="-7" r="3" fill="${F}"/>
  <path d="M-1 8 6 22H-8Z" fill="${K}"/><path d="M-18 30V42M-8 30V42M2 30V42M12 30V42M22 30V42" stroke="${K}" stroke-width="2.5"/></g>`;
const bag = (x, y, f = B, e = D) => `<g transform="translate(${x} ${y})"><path d="M-44-14C-30-22 30-22 44-14 50-4 50 8 44 16 28 22-28 22-44 16-50 8-50-4-44-14Z" fill="${f}"/><path d="M-47 4C-20 12 24 10 47 2 48 8 47 12 44 16 28 22-28 22-44 16-46 12-47 8-47 4Z" fill="${e}"/><path d="M-36-14V-6M-28-16V-8" stroke="${K}" stroke-width="2"/></g>`;

export const ART = {
  door: svg(`<path d="M48 220V74L82 34H158L192 74V220Z" fill="${N}"/><path d="M66 220V82L90 52H150L174 82V220Z" fill="${K}"/>
    <path d="M66 220V82L82 62V220Z" fill="${M}"/><path d="M174 220V82L158 62V220Z" fill="#2b2927"/>
    <path d="M92 220C92 160 98 142 120 142S148 160 148 220Z" fill="${S}"/><path d="M92 220C92 160 98 142 120 142 110 160 106 190 106 220Z" fill="${R}"/>
    ${skull(120, 116, .46)}<path d="M145 168C166 168 170 158 170 142" fill="none" stroke="${M}" stroke-width="9" stroke-linecap="round"/><circle cx="170" cy="138" r="8" fill="${B}"/><path d="M36 220H204" stroke="${D}" stroke-width="5"/>`),
  cape: svg(`<path d="M120 20V52" stroke="${M}" stroke-width="6"/><path d="M34 52H206" stroke="${N}" stroke-width="12" stroke-linecap="round"/>
    <path d="M52 48C84 66 156 66 188 48 184 92 210 130 200 176L182 160 176 208 154 182 140 222 120 190 98 218 88 184 62 206 60 164 38 178C32 130 56 92 52 48Z" fill="${B}"/>
    <path d="M124 61C150 61 172 58 188 48 184 92 210 130 200 176L182 160 176 208 154 182 140 222 126 199C146 150 142 100 124 61Z" fill="${D}"/>
    <path d="M92 98C98 90 108 92 110 100 104 106 96 106 92 98ZM130 100C132 92 142 90 148 98 144 106 136 106 130 100ZM108 134C114 126 126 126 132 134 128 150 112 150 108 134Z" fill="${K}"/>
    <path d="M64 120 82 128M66 132 80 114M160 152 176 142M162 140 176 156" stroke="${R}" stroke-width="3"/><circle cx="54" cy="50" r="9" fill="${R}"/><circle cx="186" cy="50" r="9" fill="${S}"/>`),
  lantern: svg(`<path d="M10 24C70 6 92 22 118 44" fill="none" stroke="${N}" stroke-width="12"/><path d="M10 24C70 6 92 22 118 44" fill="none" stroke="${M}" stroke-width="12" stroke-dasharray="4 7"/>
    <circle cx="120" cy="134" r="100" fill="${S}" opacity=".35"/><circle cx="120" cy="134" r="72" fill="${R}" opacity=".35"/>
    <circle cx="120" cy="54" r="13" fill="none" stroke="${B}" stroke-width="6"/><path d="M78 92 104 68H136L162 92Z" fill="${B}"/><path d="M124 68H136L162 92H126Z" fill="${D}"/>
    <path d="M84 92H156V188H84Z" fill="${S}"/>${flame(120, 178, 1.7)}<path d="M84 92V188M156 92V188M108 92V188M132 92V188" stroke="${D}" stroke-width="6"/><path d="M72 188H168L176 208H64Z" fill="${B}"/><path d="M126 188H168L176 208H130Z" fill="${D}"/>`),
  skull: svg(`<ellipse cx="120" cy="222" rx="50" ry="7" fill="${S}" opacity=".6"/><path d="M84 150C70 176 92 184 82 208M112 156C110 180 124 184 118 212M146 152C158 172 146 186 156 202" fill="none" stroke="${M}" stroke-width="6" stroke-linecap="round"/>
    ${skull(120, 112, 1.2)}<path d="M104 14H136V36H104Z" fill="${B}"/><path d="M122 14H136V36H122Z" fill="${D}"/>${flame(120, 14, .4)}
    <path d="M174 116H214V136H174Z" fill="${N}"/><path d="M206 134V198" stroke="${B}" stroke-width="12"/><path d="M200 146H207M200 158H210M200 170H207M200 182H210" stroke="${K}" stroke-width="2.5"/>`),
  starch: svg(`<ellipse cx="120" cy="196" rx="98" ry="20" fill="${N}"/><ellipse cx="120" cy="190" rx="98" ry="20" fill="${M}"/><ellipse cx="120" cy="189" rx="78" ry="13" fill="${N}"/>
    <path d="M58 118 98 96H188L182 176 142 190H58Z" fill="${D}"/><path d="M58 118H146L142 190H58Z" fill="${B}"/><path d="M58 118 98 96H188L146 118Z" fill="${F}"/>
    <g transform="translate(100 152) scale(.42)"><path d="M-46-8C-48-52-22-66 0-66S48-46 46-8C45 8 34 14 32 24L30 42H-28L-31 24C-33 12-45 8-46-8Z" fill="${D}"/><circle cx="-20" cy="-4" r="13" fill="${B}"/><circle cx="20" cy="-4" r="13" fill="${B}"/><path d="M0 8 7 22H-7Z" fill="${B}"/></g>
    <path d="M92 82C80 66 104 56 92 36M124 78C112 60 138 50 124 26M156 82C144 66 168 56 156 38" fill="none" stroke="${R}" stroke-width="5" stroke-linecap="round"/>`),
  seal: svg(`<path d="M92 104 78 226 98 212 114 230 122 104Z" fill="${D}"/><path d="M116 104 128 222 146 206 166 218 150 100Z" fill="${B}"/>
    <path d="M129 142 151 139M131 156 153 153M132 170 155 167M134 184 150 182M93 148H113M91 164H112M89 180H110" stroke="${K}" stroke-width="3"/>
    <path d="M120 18C146 14 152 30 166 40 186 52 178 74 180 90 180 112 160 118 148 132 134 146 112 140 98 134 78 132 68 116 62 100 52 82 66 68 70 52 78 30 98 26 120 18Z" fill="${R}"/>
    <path d="M166 40C186 52 178 74 180 90 180 112 160 118 148 132 134 146 112 140 98 134 150 130 172 90 166 40Z" fill="${S}"/><circle cx="120" cy="80" r="40" fill="${S}"/><circle cx="122" cy="82" r="37" fill="${R}"/>
    <g transform="translate(121 86) scale(.44)"><path d="M-46-8C-48-52-22-66 0-66S48-46 46-8C45 8 34 14 32 24L30 42H-28L-31 24C-33 12-45 8-46-8Z" fill="${S}"/><circle cx="-20" cy="-4" r="13" fill="${R}"/><circle cx="20" cy="-4" r="13" fill="${R}"/></g>`),
  kindling: svg(`<path d="M120 6C126 50 182 78 178 142 176 190 150 212 120 212S64 190 62 142C60 104 86 92 90 58 104 70 116 44 120 6Z" fill="${S}"/>
    <path d="M124 52C126 88 164 104 160 152 158 188 140 206 120 206S82 190 80 154C80 126 98 120 102 96 114 100 122 82 124 52Z" fill="${R}"/>
    <path d="M120 112C120 134 142 142 140 170 138 192 130 202 120 202S100 192 100 170C100 150 118 140 120 112Z" fill="${F}"/>
    <circle cx="120" cy="158" r="8" fill="${K}"/><path d="M112 170H128L132 204H108ZM112 172 98 150M128 172 142 150" fill="${K}" stroke="${K}" stroke-width="5" stroke-linecap="round"/>
    <path d="M52 204H188L172 230H68Z" fill="${M}"/><path d="M128 204H188L172 230H128Z" fill="${N}"/>`),
  stool: svg(`<path d="M58 140 44 218H62L80 140ZM182 140 196 218H178L160 140Z" fill="${D}"/><path d="M94 142 88 206H102L110 142ZM146 142 152 206H138L130 142Z" fill="${N}"/>
    <path d="M36 124H204V148H36Z" fill="${B}"/><path d="M130 124H204V148H130Z" fill="${D}"/><path d="M36 124C30 96 52 92 120 92S210 96 204 124Z" fill="${R}"/><path d="M128 92C190 92 210 96 204 124H140C150 110 144 100 128 92Z" fill="${S}"/>
    <circle cx="60" cy="136" r="4" fill="${K}"/><circle cx="90" cy="136" r="4" fill="${K}"/><circle cx="120" cy="136" r="4" fill="${K}"/><circle cx="150" cy="136" r="4" fill="${K}"/><circle cx="180" cy="136" r="4" fill="${K}"/>
    <path d="M118 8H168L164 62C184 68 204 72 204 92H116Z" fill="${N}"/><path d="M118 8H136L132 92H116Z" fill="${M}"/><path d="M112 84H206V96H112Z" fill="${M}"/><path d="M130 40H167" stroke="${B}" stroke-width="5"/>`),
  lectern: svg(`<path d="M84 226C84 164 92 142 120 142S156 164 156 226Z" fill="${R}"/><path d="M124 142C150 144 156 168 156 226H122C132 196 134 164 124 142Z" fill="${S}"/>
    <path d="M94 160C64 150 60 128 66 108M146 160C176 150 180 128 174 108" fill="none" stroke="${M}" stroke-width="12" stroke-linecap="round"/>${skull(120, 128, .5)}
    <path d="M22 50C54 36 94 38 120 54V106C94 90 54 88 22 102Z" fill="${B}"/><path d="M218 50C186 36 146 38 120 54V106C146 90 186 88 218 102Z" fill="${D}"/><path d="M22 102C54 88 94 90 120 106 146 90 186 88 218 102V110C186 98 146 100 120 116 94 100 54 98 22 110Z" fill="${S}"/>
    <path d="M38 60C60 53 84 54 106 63M38 73C60 66 84 67 106 76M38 86C58 80 72 80 90 84M134 63C156 54 180 53 202 60M134 76C156 67 180 66 202 73" fill="none" stroke="${K}" stroke-width="3"/><path d="M178 78V126L186 118 194 126V80Z" fill="${R}"/>`),
  example: svg(`<path d="M14 214H226" stroke="${D}" stroke-width="6"/><g transform="translate(20 0)"><path d="M168 212V92" stroke="${N}" stroke-width="14"/>
    <circle cx="168" cy="96" r="20" fill="${B}"/><path d="M168 76A20 20 0 0 1 168 116Z" fill="${D}"/><path d="M146 92C146 66 190 66 190 92Z" fill="${M}"/><path d="M148 122H188L194 212H142Z" fill="${M}"/><path d="M168 122H188L194 212H168Z" fill="${N}"/><path d="M144 146H192M143 170H193" stroke="${B}" stroke-width="5"/></g>
    <path d="M60 104 26 212H100L90 104Z" fill="${N}"/><path d="M60 104 26 212H58L74 104Z" fill="${S}"/><circle cx="74" cy="82" r="18" fill="${B}"/><path d="M48 74H102L98 60H52Z" fill="${K}" stroke="${M}" stroke-width="3"/><path d="M46 60C48 38 102 38 104 60Z" fill="${R}"/>
    <path d="M84 118 128 102" stroke="${N}" stroke-width="13" stroke-linecap="round"/><path d="M122 92H150V101H134V114H124Z" fill="${B}"/>`),
  sandbag: svg(`${bag(70, 196)}${bag(166, 196)}${bag(118, 162, R, S)}${bag(214, 162, D, N)}${bag(22, 162, D, N)}${bag(70, 128)}${bag(166, 128)}
    <path d="M92 110V70H148V110Z" fill="${N}"/><path d="M84 74C84 30 156 30 156 74Z" fill="${M}"/><path d="M122 41C146 43 156 54 156 74H126Z" fill="${N}"/><path d="M76 72H164V80H76Z" fill="${M}"/><circle cx="107" cy="92" r="10" fill="${R}"/><circle cx="135" cy="92" r="10" fill="${R}"/><circle cx="104" cy="89" r="3" fill="${F}"/><circle cx="132" cy="89" r="3" fill="${F}"/><path d="M116 28H124V42H116Z" fill="${B}"/><path d="M0 222H240" stroke="${D}" stroke-width="5"/>`),
  cherub: svg(`<path d="M98 104C70 50 34 50 14 66 22 74 26 76 36 78 28 86 32 92 46 94 42 104 54 110 98 122Z" fill="${B}"/><path d="M142 104C170 50 206 50 226 66 218 74 214 76 204 78 212 86 208 92 194 94 198 104 186 110 142 122Z" fill="${D}"/>
    <path d="M96 102C90 150 96 172 120 172S150 150 144 102Z" fill="${B}"/><path d="M122 102H144C150 150 144 172 120 172 134 156 134 130 122 110Z" fill="${D}"/><path d="M96 158C110 168 130 168 144 158L138 182C126 188 114 188 102 182Z" fill="${R}"/>
    <path d="M108 182 102 208M132 182 138 208" stroke="${B}" stroke-width="13" stroke-linecap="round"/>${skull(120, 76, .72)}<path d="M120 28V12M90 10C104 4 112 8 120 12 128 16 138 16 150 10" fill="none" stroke="${M}" stroke-width="6" stroke-linecap="round"/>
    <path d="M144 132 182 148V174" fill="none" stroke="${M}" stroke-width="5"/><path d="M166 174H198L192 202H172Z" fill="${M}"/><path d="M182 174H198L192 202H182Z" fill="${N}"/><path d="M182 170C172 156 194 150 206 136" fill="none" stroke="${R}" stroke-width="5" stroke-linecap="round"/>`),
  loader: svg(`<path d="M126 60H196C220 60 236 84 236 110S220 160 196 160H126Z" fill="${B}"/><path d="M126 112H236C236 138 220 160 196 160H126Z" fill="${D}"/><path d="M126 60H146V160H126Z" fill="${R}"/><path d="M126 112H146V160H126Z" fill="${S}"/><path d="M104 74H126V146H104Z" fill="${M}"/><path d="M104 112H126V146H104Z" fill="${N}"/>
    <path d="M104 110C76 122 70 148 0 156" fill="none" stroke="${M}" stroke-width="9" stroke-dasharray="13 5"/>
    ${[14, 44, 74].map((x, i) => `<g transform="translate(${x} ${158 - i * 7})"><path d="M-10 58-2 18 10 18 14 58Z" fill="${i % 2 ? S : R}"/><path d="M2 24 18-6" stroke="${B}" stroke-width="6" stroke-linecap="round"/><circle cx="-1" cy="8" r="9" fill="${B}"/></g>`).join('')}
    <path d="M120 176H226V188H120Z" fill="${M}"/><circle cx="144" cy="198" r="14" fill="${N}"/><circle cx="202" cy="198" r="14" fill="${N}"/><path d="M0 216H240" stroke="${D}" stroke-width="5"/>`),
  hull: svg(`<path d="M24 20H216V220H24Z" fill="${N}"/><path d="M24 20H122V118H24ZM126 122H216V220H126Z" fill="${M}"/><path d="M24 120H216M124 20V220" stroke="${K}" stroke-width="5"/>
    <path d="M76 62 110 46 150 52 178 86 184 132 160 178 116 194 74 174 56 128Z" fill="${K}"/><path d="M76 62 110 46 150 52 178 86" fill="none" stroke="${B}" stroke-width="5"/>
    <path d="M88 188C86 150 96 134 120 134S154 150 152 182L116 194Z" fill="${R}"/><path d="M126 134C148 138 154 152 152 182L122 192C134 172 136 152 126 134Z" fill="${S}"/>${skull(120, 108, .52)}
    <path d="M96 150 64 118M144 150 176 114" stroke="${B}" stroke-width="11" stroke-linecap="round"/><g fill="${B}">${[40, 88, 152, 200].map((x) => `<circle cx="${x}" cy="34" r="5"/><circle cx="${x}" cy="206" r="5"/>`).join('')}</g>`),
  parts: svg(`<path d="M72 128V62C72 50 90 50 90 62V128Z" fill="${B}"/><path d="M68 62V34M77 54V24M86 54V28M94 66 102 48" stroke="${B}" stroke-width="7" stroke-linecap="round"/><path d="M70 98H92V110H70Z" fill="${R}"/>
    <path d="M152 128V52H174V128Z" fill="${M}"/><path d="M165 52H174V128H165Z" fill="${N}"/><path d="M148 30H200C206 30 208 40 206 54H148Z" fill="${M}"/><circle cx="163" cy="88" r="13" fill="${N}"/><circle cx="163" cy="88" r="6" fill="${R}"/>${skull(122, 112, .5)}
    <path d="M36 124H204V220H36Z" fill="${D}"/><path d="M36 124H204V148H36ZM36 154H204V184H36ZM36 190H204V220H36Z" fill="${B}"/><path d="M150 124H204V148H150ZM150 154H204V184H150ZM150 190H204V220H150Z" fill="${D}"/><path d="M36 124H50V220H36ZM190 124H204V220H190Z" fill="${N}"/>
    <path d="M88 158H138V188H88Z" fill="${R}"/><path d="M97 168H129M97 178H119" stroke="${F}" stroke-width="4"/>`),
  mine: svg(`<path d="M0 178H240V240H0Z" fill="${N}"/><path d="M0 178H240" stroke="${D}" stroke-width="5"/><ellipse cx="146" cy="182" rx="50" ry="10" fill="${K}"/><path d="M100 180C100 166 192 166 192 180V198C192 210 100 210 100 198Z" fill="${M}"/><path d="M150 169C180 170 192 174 192 180V198C192 204 172 208 150 207Z" fill="#2b2927"/><path d="M134 156H158V172H134Z" fill="${R}"/>
    <path d="M94 20H136L132 92C152 98 184 106 186 128H90Z" fill="${B}"/><path d="M118 20H136L132 92C152 98 184 106 186 128H124C132 100 126 62 118 20Z" fill="${D}"/><path d="M86 126H188V140H86Z" fill="${S}"/><path d="M130 60 146 56M130 74 147 70M131 88 148 84" stroke="${K}" stroke-width="4"/><path d="M88 14H142V30H88Z" fill="${R}"/>
    <g fill="${K}"><ellipse cx="26" cy="204" rx="15" ry="6"/><ellipse cx="66" cy="218" rx="15" ry="6"/></g><path d="M206 178V118" stroke="${B}" stroke-width="5"/><path d="M206 116 236 128 206 142Z" fill="${R}"/>`),
  grox: svg(`<path d="M22 28C78 8 150 24 178 66L222 90C234 98 232 116 220 120L150 126C160 144 190 146 212 140L206 156C170 172 124 168 102 146 74 156 40 154 10 140V34Z" fill="${M}"/>
    <path d="M10 104C60 128 110 120 150 126 160 144 190 146 212 140L206 156C170 172 124 168 102 146 74 156 40 154 10 140Z" fill="${N}"/>
    <path d="M34 26 44 2 62 22ZM74 22 90 0 104 28ZM116 32 136 14 144 46Z" fill="${B}"/><path d="M150 126 156 140 164 125 171 140 179 123 186 139 194 121 201 136 209 120Z" fill="${F}"/>
    <path d="M124 70 156 78" stroke="${K}" stroke-width="7" stroke-linecap="round"/><circle cx="140" cy="84" r="9" fill="${R}"/><circle cx="142" cy="84" r="3" fill="${K}"/><circle cx="212" cy="102" r="4" fill="${K}"/>
    <path d="M160 200V172M178 200 190 170M136 200 124 178" stroke="${B}" stroke-width="9" stroke-linecap="round"/><circle cx="160" cy="169" r="7" fill="${B}"/><circle cx="191" cy="167" r="7" fill="${B}"/><path d="M78 196H232L216 232H94Z" fill="${R}"/><path d="M160 196H232L216 232H160Z" fill="${S}"/>`),
  lucky: svg(`<path d="M120 0V38" stroke="${M}" stroke-width="7" stroke-dasharray="10 4"/><path d="M62 72C62 24 178 24 178 72Z" fill="${R}"/><path d="M128 36C164 38 178 50 178 72H140C142 58 138 46 128 36Z" fill="${S}"/>
    <path d="M94 196C94 152 102 140 120 140S146 152 146 196Z" fill="${M}"/><circle cx="120" cy="118" r="20" fill="${B}"/><path d="M120 98A20 20 0 0 1 120 138 32 32 0 0 0 120 98Z" fill="${D}"/><circle cx="113" cy="115" r="3" fill="${K}"/><circle cx="127" cy="115" r="3" fill="${K}"/><path d="M112 126H128" stroke="${K}" stroke-width="3"/>
    <path d="M142 156 194 122" stroke="${B}" stroke-width="9" stroke-linecap="round"/><path d="M70 72V196M95 72V196M145 72V196M170 72V196" stroke="${D}" stroke-width="6"/><path d="M56 194H184V212H56Z" fill="${R}"/><path d="M124 194H184V212H124Z" fill="${S}"/>
    <path d="M66 212 74 230 82 212ZM94 212 102 230 110 212ZM130 212 138 230 146 212ZM158 212 166 230 174 212Z" fill="${B}"/><path d="M58 64H182V78H58Z" fill="${N}"/>`),
  blotter: svg(`<path d="M20 186 60 158H226L196 214H20Z" fill="${B}"/><path d="M52 174H120M46 184H98M40 194H88" stroke="${D}" stroke-width="4"/><path d="M128 196C120 182 146 184 152 176 164 168 172 182 190 178 204 180 190 194 196 200 180 208 166 200 152 206 140 206 134 204 128 196Z" fill="${S}"/>
    <path d="M44 112H196C190 160 160 178 120 178S50 160 44 112Z" fill="${R}"/><path d="M130 112H196C190 160 160 178 120 178 140 160 142 134 130 112Z" fill="${S}"/><path d="M34 96H206V114H34Z" fill="${B}"/><path d="M130 96H206V114H130Z" fill="${D}"/>
    <path d="M110 96 106 66H134L130 96Z" fill="${N}"/>${skull(120, 44, .62)}`),
  relic: svg(`<path d="M120 4V32M108 14H132" stroke="${B}" stroke-width="7"/><path d="M66 76C66 18 174 18 174 76Z" fill="${B}"/><path d="M126 32C160 34 174 48 174 76H140C144 58 138 42 126 32Z" fill="${D}"/>
    <path d="M72 76H168V188H72Z" fill="${S}"/><path d="M84 176C98 160 142 160 156 176V188H84Z" fill="${R}"/>
    <path d="M110 168C104 158 112 154 112 146 112 138 106 134 112 128 118 126 122 126 128 128 134 134 128 138 128 146 128 154 136 158 130 168ZM112 124C108 118 114 114 114 108 112 102 116 98 120 98S128 102 126 108C126 114 132 118 128 124ZM115 94C110 86 114 78 120 78S130 86 125 94Z" fill="${F}"/>
    <path d="M78 80V184M162 80V184" stroke="${B}" stroke-width="10"/><path d="M58 186H182V202H58Z" fill="${B}"/><path d="M126 186H182V202H126Z" fill="${D}"/><path d="M44 202H196V226H44Z" fill="${M}"/><path d="M126 202H196V226H126Z" fill="${N}"/><path d="M92 206H148V222H92Z" fill="${F}"/><path d="M100 214H140" stroke="${K}" stroke-width="3"/>`),
  // Drawn for the gold page, so its colours differ from the rest.
  declogger: svg(`<g fill="#fff3c4">${Array.from({ length: 24 }, (_, i) => `<path d="M120 100 ${i % 2 ? '113-6H127' : '108-26H132'}Z" transform="rotate(${i * 15} 120 100)"/>`).join('')}</g><circle cx="120" cy="84" r="58" fill="#fffbe8"/><circle cx="120" cy="84" r="49" fill="#d99a12"/>
    <path d="M74 206C72 146 88 124 120 124S168 146 166 206Z" fill="#fffbe8"/><path d="M126 124C156 126 168 150 166 206H132C146 176 146 146 126 124Z" fill="#dfc27a"/><path d="M92 128 120 162 148 128 156 134 126 172V206H114V172L84 134Z" fill="${S}"/>
    ${skull(120, 88, .72)}<path d="M82 50 92 30 104 44 120 20 136 44 148 30 158 50Z" fill="${S}"/><circle cx="120" cy="20" r="5" fill="${R}"/>
    <path d="M194 62V196" stroke="${S}" stroke-width="9" stroke-linecap="round"/><path d="M172 64C172 26 216 26 216 64Z" fill="${R}"/><path d="M198 36C212 40 216 50 216 64H202C206 54 204 44 198 36Z" fill="${S}"/><path d="M168 62H220V72H168Z" fill="${S}"/>
    <path d="M158 156 190 138" stroke="#dfc27a" stroke-width="16" stroke-linecap="round"/><circle cx="194" cy="136" r="10" fill="${B}"/><path d="M82 156 66 184" stroke="#fffbe8" stroke-width="16" stroke-linecap="round"/>
    <path d="M14 192H226V234H14Z" fill="${N}"/><path d="M14 192H226V204H14Z" fill="${M}"/><path d="M4 186H30V240H4ZM210 186H236V240H210Z" fill="${M}"/>
    <path d="M52 192C60 178 82 186 92 180 108 172 122 184 138 180 156 176 168 182 182 192V204C182 216 172 216 172 206 172 200 164 200 164 208V222C164 232 150 232 150 222V210C150 202 138 202 138 210 138 218 126 218 126 208 126 200 104 200 104 210V226C104 236 90 236 90 226V208C90 200 78 200 78 210 78 218 66 218 66 208 66 200 52 202 52 192Z" fill="#7f9a1c"/><circle cx="84" cy="190" r="4" fill="#c3d845"/><circle cx="142" cy="188" r="5" fill="#c3d845"/><circle cx="112" cy="191" r="3" fill="#c3d845"/>`),
};

// The assessor on the title and question screens. app.js lowers .burn (the
// candle) as the quiz goes on by setting --burn from 0 to 1.
export const ASSESSOR = `<svg viewBox="0 -54 440 674" aria-hidden="true" focusable="false">
  <defs>
    <radialGradient id="halo"><stop offset="0" stop-color="#a3131c" stop-opacity=".85"/><stop offset=".45" stop-color="#5c0b12" stop-opacity=".6"/><stop offset="1" stop-color="#050404" stop-opacity="0"/></radialGradient>
    <linearGradient id="bone" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#fff0d2"/><stop offset=".5" stop-color="#dccbaa"/><stop offset="1" stop-color="#8d7a5e"/></linearGradient>
    <linearGradient id="wax" x1="0" x2="1"><stop offset="0" stop-color="#fff3da"/><stop offset="1" stop-color="#b8a483"/></linearGradient>
    <radialGradient id="lens" cx=".38" cy=".35"><stop offset="0" stop-color="#ffb7a5"/><stop offset=".3" stop-color="#e2202c"/><stop offset="1" stop-color="#4d060c"/></radialGradient>
    <clipPath id="above"><path d="M0-200H440V196H0Z"/></clipPath>
  </defs>
  <circle cx="220" cy="230" r="220" fill="url(#halo)"/>
  <g fill="none" stroke-linecap="round"><path d="M150 440C120 500 172 520 146 600M182 456C170 520 206 540 188 616M286 446C316 500 270 540 300 610" stroke="#2c2927" stroke-width="13"/><path d="M147 440C117 500 169 520 143 600M283 446C313 500 267 540 297 610" stroke="#6f6a63" stroke-width="3"/></g>
  <g clip-path="url(#above)"><g class="burn">
    <path d="M176 60C186 52 254 52 264 60V240H176Z" fill="url(#wax)"/><path d="M176 60C186 52 254 52 264 60 254 70 186 70 176 60Z" fill="#fff8e8"/>
    <path d="M176 62C184 74 188 92 186 122 184 132 176 130 176 122ZM240 66C242 84 240 98 246 104 254 106 252 80 264 62Z" fill="#fff3da"/><path d="M220 60V44" stroke="#15100d" stroke-width="4"/>
    <g class="flame"><path d="M220 50C190 28 202-6 220-46 238-6 250 28 220 50Z" fill="#d3202a"/><path d="M220 48C202 32 208 8 220-16 232 8 238 32 220 48Z" fill="#fff3d6"/></g>
  </g></g>
  <path d="M74 318C62 212 128 164 222 164S378 214 366 318C363 350 342 360 336 384L332 420C300 436 140 436 108 420L104 384C98 360 78 350 74 318Z" fill="url(#bone)"/>
  <path d="M288 178C346 200 372 252 366 318 363 350 342 360 336 384L332 420C322 425 306 428 288 430 312 372 340 270 288 178Z" fill="#5e4e3b" opacity=".55"/>
  <path d="M160 176C168 164 272 164 282 178 276 190 280 214 270 216 262 218 262 194 250 192 238 192 244 236 232 238 220 238 226 194 208 192 194 192 200 220 190 220 180 220 184 190 160 176Z" fill="#fff0d2"/>
  <path d="M96 268 122 246 116 226 142 212" fill="none" stroke="#6d5b45" stroke-width="3"/>
  <path d="M106 312C108 272 188 268 194 308 196 340 178 358 150 356 122 354 104 340 106 312Z" fill="#080505"/><path d="M108 306C116 276 184 276 193 304 176 288 126 288 108 306Z" fill="#6d5b45"/>
  <circle cx="288" cy="316" r="56" fill="#25211f"/><circle cx="286" cy="314" r="51" fill="#67615a"/><circle cx="288" cy="316" r="41" fill="#171312"/><circle cx="288" cy="316" r="32" fill="url(#lens)" class="eye"/>
  <g fill="#1a1614"><circle cx="286" cy="268" r="4"/><circle cx="332" cy="314" r="4"/><circle cx="286" cy="360" r="4"/><circle cx="240" cy="314" r="4"/></g>
  <path d="M216 342C228 354 234 372 230 384 222 390 218 376 215 376S206 390 198 384C196 370 204 352 216 342Z" fill="#080505"/>
  <path d="M124 404C180 416 260 416 316 404L314 440C260 454 180 454 126 440Z" fill="#d6c5a4"/><path d="M124 404C180 416 260 416 316 404" fill="none" stroke="#2a2019" stroke-width="4"/>
  <path d="M148 410V446M172 413V449M196 415V451M220 416V452M244 415V451M268 413V449M292 410V446" stroke="#2a2019" stroke-width="4"/>
  <path d="M336 392 330 560 348 546 364 564 368 388Z" fill="#e9dcc3"/><path d="M341 440H361M340 456H361M339 472H361M339 488H361M338 504H354" stroke="#3b2e24" stroke-width="3"/>
  <path d="M352 364C372 362 386 376 384 394 384 412 370 422 352 420 334 420 322 408 322 392 322 374 336 364 352 364Z" fill="#b3121d"/><circle cx="353" cy="392" r="18" fill="#7d0c14"/><path d="M353 380V404M343 388H363" stroke="#d3303a" stroke-width="4"/>
</svg>`;
