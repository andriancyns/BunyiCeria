#!/usr/bin/env python3
"""Generate lush, warm storybook-style 2D cartoon SVGs for BunyiCeria (no redundant inner circle bg)."""
import os

ROOT = os.path.join(os.getcwd(), "public", "assets")
os.makedirs(os.path.join(ROOT, "categories"), exist_ok=True)
os.makedirs(os.path.join(ROOT, "items"), exist_ok=True)

INK = "#4A2E1B"


def wrap_svg(title: str, body: str, defs: str = "") -> str:
    defs_block = f"  <defs>\n{defs}\n  </defs>\n" if defs else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" '
        f'role="img" aria-label="{title}">\n'
        f"{defs_block}"
        f'  <g stroke="{INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">\n'
        f"{body}\n"
        f"  </g>\n"
        f"</svg>\n"
    )


CATEGORIES = {
    "animals": wrap_svg(
        "Hewan",
        """
        <!-- Soft shadow -->
        <ellipse cx="128" cy="216" rx="68" ry="14" fill="#D97706" fill-opacity="0.22" stroke="none"/>
        <!-- Cute kitty face emblem representing Animals -->
        <path d="M58 112 L52 44 L112 78 Z" fill="url(#catEar)"/>
        <path d="M198 112 L204 44 L144 78 Z" fill="url(#catEar)"/>
        <path d="M69 98 L66 60 L96 79 Z" fill="#FBCFE8" stroke="none"/>
        <path d="M187 98 L190 60 L160 79 Z" fill="#FBCFE8" stroke="none"/>
        <ellipse cx="128" cy="142" rx="82" ry="70" fill="url(#catFace)"/>
        <ellipse cx="128" cy="166" rx="54" ry="38" fill="#FFF7ED" stroke="none" fill-opacity="0.55"/>
        <!-- Forehead stripes -->
        <path d="M114 76 L128 96 L142 76" fill="none" stroke="#C2410C" stroke-width="7"/>
        <!-- Glossy eyes -->
        <circle cx="96" cy="134" r="12" fill="#3B2314" stroke="none"/>
        <circle cx="92" cy="129" r="4.2" fill="#FFFFFF" stroke="none"/>
        <circle cx="160" cy="134" r="12" fill="#3B2314" stroke="none"/>
        <circle cx="156" cy="129" r="4.2" fill="#FFFFFF" stroke="none"/>
        <!-- Rosy cheeks -->
        <ellipse cx="76" cy="154" rx="14" ry="9" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <ellipse cx="180" cy="154" rx="14" ry="9" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <!-- Nose & Smile -->
        <path d="M117 151 Q128 145 139 151 Q128 164 117 151 Z" fill="#FB7185" stroke-width="5"/>
        <path d="M128 159 Q116 174 104 166 M128 159 Q140 174 152 166" fill="none" stroke-width="5.5"/>
        <!-- Whiskers -->
        <path d="M36 142 L74 148 M34 162 L74 160 M220 142 L182 148 M222 162 L182 160" fill="none" stroke-width="5.5"/>
        <!-- Top highlight -->
        <path d="M88 92 Q112 78 134 82" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="6"/>
        """,
        defs="""    <linearGradient id="catFace" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDBA74"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="catEar" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FB923C"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>""",
    ),
    "vehicles": wrap_svg(
        "Kendaraan",
        """
        <ellipse cx="128" cy="212" rx="88" ry="15" fill="#0284C7" fill-opacity="0.22" stroke="none"/>
        <!-- Roof -->
        <path d="M52 132 L72 78 Q80 62 102 62 L154 62 Q176 62 184 78 L204 132 Z" fill="url(#vehTop)"/>
        <!-- Windows -->
        <path d="M74 126 L88 86 Q92 78 104 78 L152 78 Q164 78 168 86 L182 126 Z" fill="url(#vehGlass)"/>
        <line x1="128" y1="78" x2="128" y2="126" stroke-width="6"/>
        <path d="M96 86 L86 116" stroke="#FFFFFF" stroke-opacity="0.7" stroke-width="6"/>
        <!-- Body -->
        <rect x="28" y="122" width="200" height="62" rx="28" fill="url(#vehBody)"/>
        <rect x="44" y="130" width="168" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.28" stroke="none"/>
        <!-- Cute smile bumper -->
        <path d="M104 162 Q128 176 152 162" fill="none" stroke="#FFFFFF" stroke-width="5.5"/>
        <!-- Headlights -->
        <circle cx="54" cy="152" r="12" fill="#FEF08A" stroke-width="5"/>
        <circle cx="202" cy="152" r="12" fill="#FEF08A" stroke-width="5"/>
        <!-- Wheels -->
        <circle cx="80" cy="184" r="28" fill="#475569"/>
        <circle cx="80" cy="184" r="13" fill="#F8FAFC" stroke="none"/>
        <circle cx="80" cy="184" r="6" fill="#94A3B8" stroke="none"/>
        <circle cx="176" cy="184" r="28" fill="#475569"/>
        <circle cx="176" cy="184" r="13" fill="#F8FAFC" stroke="none"/>
        <circle cx="176" cy="184" r="6" fill="#94A3B8" stroke="none"/>
        <!-- Motion sparkles -->
        <path d="M22 104 L38 104 M16 118 L30 118" stroke="#38BDF8" stroke-width="6"/>
        """,
        defs="""    <linearGradient id="vehTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>
    <linearGradient id="vehBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0EA5E9"/>
      <stop offset="100%" stop-color="#0369A1"/>
    </linearGradient>
    <linearGradient id="vehGlass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#E0F2FE"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>""",
    ),
    "home_nature": wrap_svg(
        "Rumah dan Alam",
        """
        <ellipse cx="128" cy="214" rx="84" ry="14" fill="#059669" fill-opacity="0.22" stroke="none"/>
        <!-- Happy Sun -->
        <circle cx="192" cy="64" r="28" fill="url(#sunGrad)"/>
        <path d="M192 22 L192 12 M234 64 L242 64 M222 34 L228 28 M162 34 L156 28" stroke="#F59E0B" stroke-width="6"/>
        <!-- Fluffy Cloud -->
        <path d="M40 78 C24 78 24 54 42 52 C46 34 74 30 86 44 C102 42 108 62 96 74 C92 78 48 78 40 78 Z" fill="#FFFFFF" stroke-width="5.5"/>
        <!-- House base -->
        <rect x="58" y="122" width="140" height="86" rx="16" fill="url(#wallGrad)"/>
        <!-- Roof -->
        <path d="M36 130 L128 56 L220 130 Z" fill="url(#roofGrad)"/>
        <path d="M62 120 L128 68" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="7"/>
        <!-- Door -->
        <path d="M106 208 L106 164 Q106 146 128 146 Q150 146 150 164 L150 208 Z" fill="url(#doorGrad)"/>
        <circle cx="139" cy="180" r="5" fill="#FEF08A" stroke-width="3.5"/>
        <!-- Windows -->
        <rect x="70" y="144" width="26" height="28" rx="8" fill="#E0F2FE" stroke-width="5.5"/>
        <rect x="160" y="144" width="26" height="28" rx="8" fill="#E0F2FE" stroke-width="5.5"/>
        <!-- Little bush & flower -->
        <circle cx="52" cy="198" r="18" fill="#4ADE80" stroke-width="5.5"/>
        <circle cx="204" cy="198" r="18" fill="#4ADE80" stroke-width="5.5"/>
        <circle cx="48" cy="192" r="5" fill="#FB7185" stroke="none"/>
        <circle cx="208" cy="192" r="5" fill="#FDE047" stroke="none"/>
        """,
        defs="""    <linearGradient id="sunGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>
    <linearGradient id="roofGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FB923C"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>
    <linearGradient id="wallGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
    <linearGradient id="doorGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>""",
    ),
}

ITEMS = {
    "cat": wrap_svg(
        "Kucing",
        """
        <ellipse cx="128" cy="222" rx="74" ry="13" fill="#D97706" fill-opacity="0.2" stroke="none"/>
        <path d="M54 114 L46 38 L112 76 Z" fill="#F97316"/>
        <path d="M202 114 L210 38 L144 76 Z" fill="#F97316"/>
        <path d="M66 99 L62 56 L95 77 Z" fill="#FBCFE8" stroke="none"/>
        <path d="M190 99 L194 56 L161 77 Z" fill="#FBCFE8" stroke="none"/>
        <ellipse cx="128" cy="144" rx="88" ry="74" fill="url(#g1)"/>
        <ellipse cx="128" cy="172" rx="58" ry="38" fill="#FFF7ED" fill-opacity="0.6" stroke="none"/>
        <path d="M114 72 L128 96 L142 72" fill="none" stroke="#C2410C" stroke-width="7.5"/>
        <circle cx="94" cy="136" r="13" fill="#3B2314" stroke="none"/>
        <circle cx="89" cy="131" r="4.5" fill="#FFFFFF" stroke="none"/>
        <circle cx="162" cy="136" r="13" fill="#3B2314" stroke="none"/>
        <circle cx="157" cy="131" r="4.5" fill="#FFFFFF" stroke="none"/>
        <ellipse cx="72" cy="158" rx="15" ry="9" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <ellipse cx="184" cy="158" rx="15" ry="9" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <path d="M115 154 Q128 148 141 154 Q128 168 115 154 Z" fill="#FB7185" stroke-width="5"/>
        <path d="M128 163 Q114 180 100 170 M128 163 Q142 180 156 170" fill="none" stroke-width="6"/>
        <path d="M28 146 L70 152 M26 168 L70 164 M228 146 L186 152 M230 168 L186 164" fill="none" stroke-width="6"/>
        <path d="M84 92 Q108 78 130 82" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="6"/>
        """,
        defs="""    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDBA74"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>""",
    ),
    "dog": wrap_svg(
        "Anjing",
        """
        <ellipse cx="128" cy="222" rx="74" ry="13" fill="#B45309" fill-opacity="0.2" stroke="none"/>
        <ellipse cx="50" cy="140" rx="30" ry="60" transform="rotate(14 50 140)" fill="#92400E"/>
        <ellipse cx="206" cy="140" rx="30" ry="60" transform="rotate(-14 206 140)" fill="#92400E"/>
        <circle cx="128" cy="134" r="80" fill="url(#g1)"/>
        <path d="M88 64 Q128 52 162 66" fill="none" stroke="#FFFFFF" stroke-opacity="0.4" stroke-width="6"/>
        <ellipse cx="128" cy="168" rx="48" ry="34" fill="#FEF3C7"/>
        <circle cx="96" cy="120" r="12" fill="#3B2314" stroke="none"/>
        <circle cx="92" cy="115" r="4" fill="#FFFFFF" stroke="none"/>
        <circle cx="160" cy="120" r="12" fill="#3B2314" stroke="none"/>
        <circle cx="156" cy="115" r="4" fill="#FFFFFF" stroke="none"/>
        <ellipse cx="74" cy="146" rx="13" ry="8" fill="#FB7185" fill-opacity="0.4" stroke="none"/>
        <ellipse cx="182" cy="146" rx="13" ry="8" fill="#FB7185" fill-opacity="0.4" stroke="none"/>
        <ellipse cx="128" cy="154" rx="17" ry="12" fill="#3B2314" stroke="none"/>
        <ellipse cx="124" cy="150" rx="5" ry="3" fill="#FFFFFF" fill-opacity="0.6" stroke="none"/>
        <path d="M128 166 L128 180" fill="none" stroke-width="6"/>
        <path d="M112 182 Q128 212 144 182 Z" fill="#FB7185" stroke-width="5"/>
        <path d="M82 94 Q98 84 112 94 M144 94 Q158 84 174 94" fill="none" stroke-width="6"/>
        """,
        defs="""    <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#B45309"/>
    </linearGradient>""",
    ),
    "rooster": wrap_svg(
        "Ayam",
        """
        <ellipse cx="128" cy="226" rx="64" ry="12" fill="#B45309" fill-opacity="0.2" stroke="none"/>
        <path d="M98 72 C88 34 122 26 128 50 C136 22 172 34 162 72 Z" fill="#EF4444"/>
        <path d="M58 158 C20 138 18 90 48 84 C38 112 56 134 78 136" fill="url(#tail)"/>
        <path d="M52 174 C38 130 70 104 108 108 C112 70 160 62 180 92 C202 124 212 188 156 204 C100 218 64 202 52 174 Z" fill="url(#body)"/>
        <path d="M96 146 Q128 198 164 156 Q134 130 96 146 Z" fill="#F59E0B"/>
        <ellipse cx="154" cy="120" rx="10" ry="6" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <circle cx="158" cy="96" r="10" fill="#3B2314" stroke="none"/>
        <circle cx="155" cy="92" r="3.5" fill="#FFFFFF" stroke="none"/>
        <path d="M182 98 L220 112 L182 126 Z" fill="#F97316"/>
        <ellipse cx="182" cy="140" rx="10" ry="15" fill="#EF4444" stroke-width="5"/>
        <path d="M114 206 L114 226 M98 226 L128 226 M152 206 L152 226 M136 226 L166 226" fill="none" stroke="#EA580C" stroke-width="8"/>
        """,
        defs="""    <linearGradient id="body" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFBEB"/>
      <stop offset="100%" stop-color="#FDE68A"/>
    </linearGradient>
    <linearGradient id="tail" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F97316"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>""",
    ),
    "cow": wrap_svg(
        "Sapi",
        """
        <ellipse cx="128" cy="222" rx="74" ry="13" fill="#B45309" fill-opacity="0.2" stroke="none"/>
        <path d="M74 74 Q56 38 88 52 Z" fill="#FDE68A"/>
        <path d="M182 74 Q200 38 168 52 Z" fill="#FDE68A"/>
        <ellipse cx="46" cy="112" rx="30" ry="17" transform="rotate(-16 46 112)" fill="#FFFFFF"/>
        <ellipse cx="210" cy="112" rx="30" ry="17" transform="rotate(16 210 112)" fill="#FFFFFF"/>
        <rect x="58" y="62" width="140" height="142" rx="58" fill="#FFFDF9"/>
        <ellipse cx="96" cy="96" rx="22" ry="18" fill="#57534E" stroke="none"/>
        <ellipse cx="164" cy="106" rx="16" ry="17" fill="#57534E" stroke="none"/>
        <circle cx="96" cy="128" r="11" fill="#3B2314" stroke="none"/>
        <circle cx="92" cy="124" r="3.8" fill="#FFFFFF" stroke="none"/>
        <circle cx="160" cy="128" r="11" fill="#3B2314" stroke="none"/>
        <circle cx="156" cy="124" r="3.8" fill="#FFFFFF" stroke="none"/>
        <ellipse cx="128" cy="174" rx="60" ry="38" fill="url(#snout)"/>
        <ellipse cx="104" cy="168" rx="8" ry="12" fill="#9D174D" stroke="none"/>
        <ellipse cx="152" cy="168" rx="8" ry="12" fill="#9D174D" stroke="none"/>
        <path d="M112 192 Q128 202 144 192" fill="none" stroke="#9D174D" stroke-width="5"/>
        """,
        defs="""    <linearGradient id="snout" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FCE7F3"/>
      <stop offset="100%" stop-color="#F9A8D4"/>
    </linearGradient>""",
    ),
    "duck": wrap_svg(
        "Bebek",
        """
        <ellipse cx="128" cy="222" rx="80" ry="13" fill="#0284C7" fill-opacity="0.22" stroke="none"/>
        <path d="M38 158 C40 118 86 122 116 122 L182 126 C214 128 220 166 198 192 C172 220 78 220 52 192 C40 180 38 168 38 158 Z" fill="url(#duckGrad)"/>
        <circle cx="150" cy="90" r="50" fill="url(#duckGrad)"/>
        <path d="M192 84 Q236 86 232 104 Q226 120 188 112 Z" fill="#F97316"/>
        <ellipse cx="150" cy="106" rx="11" ry="7" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <circle cx="164" cy="82" r="10" fill="#3B2314" stroke="none"/>
        <circle cx="161" cy="78" r="3.5" fill="#FFFFFF" stroke="none"/>
        <path d="M78 150 Q128 200 166 158 Q130 138 78 150 Z" fill="#FACC15"/>
        <path d="M126 56 Q146 46 168 54" fill="none" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="6"/>
        <path d="M26 214 Q64 200 102 214 T178 214 T230 214" fill="none" stroke="#38BDF8" stroke-width="9"/>
        """,
        defs="""    <linearGradient id="duckGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>""",
    ),
    "car": wrap_svg(
        "Mobil",
        """
        <ellipse cx="128" cy="214" rx="92" ry="14" fill="#0369A1" fill-opacity="0.2" stroke="none"/>
        <path d="M46 132 L68 74 Q76 58 98 58 L158 58 Q180 58 188 74 L210 132 Z" fill="url(#carTop)"/>
        <path d="M72 124 L86 82 Q90 74 102 74 L154 74 Q166 74 170 82 L184 124 Z" fill="#E0F2FE"/>
        <line x1="128" y1="74" x2="128" y2="124" stroke-width="6"/>
        <path d="M98 82 L88 114" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="6"/>
        <rect x="26" y="120" width="204" height="64" rx="28" fill="url(#carBody)"/>
        <rect x="42" y="128" width="172" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.3" stroke="none"/>
        <path d="M104 162 Q128 176 152 162" fill="none" stroke="#FFFFFF" stroke-width="5.5"/>
        <circle cx="52" cy="150" r="12" fill="#FEF08A" stroke-width="5"/>
        <circle cx="204" cy="150" r="12" fill="#FEF08A" stroke-width="5"/>
        <circle cx="78" cy="184" r="28" fill="#475569"/>
        <circle cx="78" cy="184" r="13" fill="#F8FAFC" stroke="none"/>
        <circle cx="178" cy="184" r="28" fill="#475569"/>
        <circle cx="178" cy="184" r="13" fill="#F8FAFC" stroke="none"/>
        """,
        defs="""    <linearGradient id="carTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FCA5A5"/>
      <stop offset="100%" stop-color="#EF4444"/>
    </linearGradient>
    <linearGradient id="carBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>""",
    ),
    "train": wrap_svg(
        "Kereta Api",
        """
        <ellipse cx="128" cy="220" rx="96" ry="12" fill="#0369A1" fill-opacity="0.18" stroke="none"/>
        <circle cx="80" cy="48" r="18" fill="#FFFFFF" stroke-width="5.5"/>
        <circle cx="112" cy="34" r="15" fill="#FFFFFF" stroke-width="5.5"/>
        <rect x="62" y="70" width="30" height="48" rx="8" fill="#475569"/>
        <rect x="130" y="70" width="82" height="100" rx="18" fill="url(#cab)"/>
        <rect x="148" y="88" width="46" height="36" rx="10" fill="#E0F2FE"/>
        <rect x="38" y="112" width="126" height="64" rx="20" fill="url(#boiler)"/>
        <rect x="52" y="122" width="94" height="10" rx="5" fill="#FFFFFF" fill-opacity="0.28" stroke="none"/>
        <circle cx="70" cy="186" r="22" fill="#475569"/>
        <circle cx="70" cy="186" r="9" fill="#FDE047" stroke="none"/>
        <circle cx="122" cy="186" r="22" fill="#475569"/>
        <circle cx="122" cy="186" r="9" fill="#FDE047" stroke="none"/>
        <circle cx="180" cy="186" r="26" fill="#475569"/>
        <circle cx="180" cy="186" r="11" fill="#FDE047" stroke="none"/>
        <line x1="22" y1="214" x2="234" y2="214" stroke="#64748B" stroke-width="9"/>
        """,
        defs="""    <linearGradient id="cab" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#60A5FA"/>
      <stop offset="100%" stop-color="#2563EB"/>
    </linearGradient>
    <linearGradient id="boiler" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>""",
    ),
    "airplane": wrap_svg(
        "Pesawat",
        """
        <!-- Puffy clouds -->
        <circle cx="64" cy="196" r="20" fill="#FFFFFF" stroke="none" fill-opacity="0.8"/>
        <circle cx="88" cy="192" r="24" fill="#FFFFFF" stroke="none" fill-opacity="0.8"/>
        <circle cx="114" cy="198" r="18" fill="#FFFFFF" stroke="none" fill-opacity="0.8"/>
        <!-- Plane -->
        <path d="M46 130 L34 72 L76 108 Z" fill="#F97316"/>
        <path d="M124 114 L162 56 L194 64 L160 120 Z" fill="#38BDF8"/>
        <path d="M34 130 Q112 96 212 108 Q234 114 234 128 Q234 146 210 154 Q112 170 38 152 Z" fill="url(#planeBody)"/>
        <circle cx="114" cy="126" r="8" fill="#38BDF8" stroke-width="4.5"/>
        <circle cx="142" cy="123" r="8" fill="#38BDF8" stroke-width="4.5"/>
        <circle cx="170" cy="123" r="8" fill="#38BDF8" stroke-width="4.5"/>
        <path d="M104 142 L152 208 L186 202 L144 138 Z" fill="url(#wing)"/>
        <path d="M200 112 L226 120 L220 140 L198 140 Z" fill="#FB923C" stroke="none"/>
        <path d="M72 122 Q132 108 188 112" fill="none" stroke="#FFFFFF" stroke-width="6" stroke-opacity="0.7"/>
        """,
        defs="""    <linearGradient id="planeBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#E2E8F0"/>
    </linearGradient>
    <linearGradient id="wing" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>""",
    ),
    "motorcycle": wrap_svg(
        "Motor",
        """
        <ellipse cx="128" cy="212" rx="92" ry="13" fill="#0369A1" fill-opacity="0.2" stroke="none"/>
        <circle cx="64" cy="170" r="35" fill="#475569"/>
        <circle cx="64" cy="170" r="15" fill="#F1F5F9" stroke="none"/>
        <circle cx="192" cy="170" r="35" fill="#475569"/>
        <circle cx="192" cy="170" r="15" fill="#F1F5F9" stroke="none"/>
        <path d="M64 170 L114 126 L162 126 L192 170" fill="none" stroke="#475569" stroke-width="11"/>
        <path d="M94 110 Q128 90 164 110 L156 138 L100 138 Z" fill="url(#motoTank)"/>
        <rect x="58" y="106" width="58" height="18" rx="9" fill="#3B2314"/>
        <path d="M160 124 L176 78 L206 78" fill="none" stroke-width="10"/>
        <circle cx="190" cy="108" r="14" fill="#FEF08A"/>
        <path d="M108 112 Q128 102 148 112" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="5"/>
        """,
        defs="""    <linearGradient id="motoTank" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>""",
    ),
    "ambulance": wrap_svg(
        "Ambulans",
        """
        <ellipse cx="128" cy="216" rx="96" ry="14" fill="#0369A1" fill-opacity="0.2" stroke="none"/>
        <rect x="112" y="54" width="32" height="24" rx="10" fill="#EF4444"/>
        <path d="M128 40 L128 32 M100 50 L92 44 M156 50 L164 44" stroke="#EF4444" stroke-width="6"/>
        <rect x="26" y="78" width="144" height="104" rx="18" fill="#FFFFFF"/>
        <path d="M162 100 L202 100 Q218 100 224 120 L230 150 L230 182 L162 182 Z" fill="#F8FAFC"/>
        <path d="M174 112 L202 112 L212 142 L174 142 Z" fill="#BAE6FD"/>
        <rect x="26" y="150" width="204" height="16" fill="#EF4444" stroke="none"/>
        <rect x="86" y="92" width="22" height="48" rx="5" fill="#EF4444" stroke="none"/>
        <rect x="73" y="105" width="48" height="22" rx="5" fill="#EF4444" stroke="none"/>
        <circle cx="78" cy="186" r="26" fill="#475569"/>
        <circle cx="78" cy="186" r="11" fill="#F8FAFC" stroke="none"/>
        <circle cx="190" cy="186" r="26" fill="#475569"/>
        <circle cx="190" cy="186" r="11" fill="#F8FAFC" stroke="none"/>
        """,
    ),
    "rain": wrap_svg(
        "Hujan",
        """
        <!-- Cozy cloud with shading -->
        <path d="M62 134 C30 134 26 88 60 84 C68 42 128 30 152 60 C186 44 222 72 212 102 C238 110 232 134 198 134 Z" fill="url(#cloudGrad)"/>
        <path d="M74 88 Q96 60 128 64" fill="none" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="8"/>
        <!-- Sparkly teardrops -->
        <path d="M76 156 Q56 190 76 206 Q96 190 76 156 Z" fill="url(#dropGrad)"/>
        <path d="M128 168 Q108 204 128 220 Q148 204 128 168 Z" fill="url(#dropGrad)"/>
        <path d="M180 154 Q160 188 180 204 Q200 188 180 154 Z" fill="url(#dropGrad)"/>
        <circle cx="71" cy="186" r="4" fill="#FFFFFF" stroke="none"/>
        <circle cx="123" cy="198" r="4" fill="#FFFFFF" stroke="none"/>
        <circle cx="175" cy="184" r="4" fill="#FFFFFF" stroke="none"/>
        """,
        defs="""    <linearGradient id="cloudGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#BAE6FD"/>
    </linearGradient>
    <linearGradient id="dropGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0284C7"/>
    </linearGradient>""",
    ),
    "doorbell": wrap_svg(
        "Bel Pintu",
        """
        <ellipse cx="128" cy="224" rx="58" ry="12" fill="#059669" fill-opacity="0.2" stroke="none"/>
        <rect x="70" y="34" width="116" height="188" rx="34" fill="url(#plate)"/>
        <rect x="88" y="54" width="80" height="148" rx="24" fill="#FFFDF9"/>
        <circle cx="128" cy="128" r="32" fill="url(#btn)"/>
        <circle cx="128" cy="128" r="16" fill="#FEF08A" stroke="none"/>
        <circle cx="120" cy="120" r="5" fill="#FFFFFF" stroke="none"/>
        <path d="M40 96 Q22 128 40 160 M216 96 Q234 128 216 160" fill="none" stroke="#10B981" stroke-width="10"/>
        <path d="M22 80 Q0 128 22 176 M234 80 Q256 128 234 176" fill="none" stroke="#34D399" stroke-width="7"/>
        """,
        defs="""    <linearGradient id="plate" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDE68A"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="btn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FB923C"/>
      <stop offset="100%" stop-color="#EA580C"/>
    </linearGradient>""",
    ),
    "alarm_clock": wrap_svg(
        "Jam Beker",
        """
        <ellipse cx="128" cy="222" rx="70" ry="12" fill="#059669" fill-opacity="0.2" stroke="none"/>
        <line x1="82" y1="188" x2="62" y2="218" stroke-width="11"/>
        <line x1="174" y1="188" x2="194" y2="218" stroke-width="11"/>
        <path d="M46 92 A34 34 0 0 1 102 52 Z" fill="url(#bell)"/>
        <path d="M210 92 A34 34 0 0 0 154 52 Z" fill="url(#bell)"/>
        <line x1="128" y1="44" x2="128" y2="72" stroke-width="8"/>
        <circle cx="128" cy="40" r="10" fill="#EF4444"/>
        <circle cx="128" cy="136" r="74" fill="url(#clk)"/>
        <circle cx="128" cy="136" r="56" fill="#FFFDF9"/>
        <!-- Hour dots -->
        <circle cx="128" cy="92" r="4" fill="#94A3B8" stroke="none"/>
        <circle cx="172" cy="136" r="4" fill="#94A3B8" stroke="none"/>
        <circle cx="128" cy="180" r="4" fill="#94A3B8" stroke="none"/>
        <circle cx="84" cy="136" r="4" fill="#94A3B8" stroke="none"/>
        <line x1="128" y1="136" x2="128" y2="96" stroke-width="8"/>
        <line x1="128" y1="136" x2="160" y2="150" stroke-width="8"/>
        <circle cx="128" cy="136" r="8" fill="#4A2E1B" stroke="none"/>
        """,
        defs="""    <linearGradient id="bell" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="clk" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FB7185"/>
      <stop offset="100%" stop-color="#E11D48"/>
    </linearGradient>""",
    ),
    "telephone": wrap_svg(
        "Telepon",
        """
        <ellipse cx="128" cy="216" rx="84" ry="13" fill="#059669" fill-opacity="0.2" stroke="none"/>
        <path d="M46 184 Q54 114 128 114 Q202 114 210 184 Q212 208 188 208 L68 208 Q44 208 46 184 Z" fill="url(#telBody)"/>
        <circle cx="128" cy="160" r="32" fill="#FFFDF9"/>
        <circle cx="128" cy="142" r="4.5" fill="#4A2E1B" stroke="none"/>
        <circle cx="146" cy="160" r="4.5" fill="#4A2E1B" stroke="none"/>
        <circle cx="128" cy="178" r="4.5" fill="#4A2E1B" stroke="none"/>
        <circle cx="110" cy="160" r="4.5" fill="#4A2E1B" stroke="none"/>
        <path d="M32 94 C32 54 224 54 224 94 L214 118 L174 112 L172 92 Q128 82 84 92 L82 112 L42 118 Z" fill="url(#telTop)"/>
        <path d="M68 42 Q128 14 188 42" fill="none" stroke="#F59E0B" stroke-width="9"/>
        <path d="M84 68 Q128 58 172 68" fill="none" stroke="#FFFFFF" stroke-opacity="0.55" stroke-width="5"/>
        """,
        defs="""    <linearGradient id="telBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#6EE7B7"/>
      <stop offset="100%" stop-color="#059669"/>
    </linearGradient>
    <linearGradient id="telTop" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#34D399"/>
      <stop offset="100%" stop-color="#047857"/>
    </linearGradient>""",
    ),
    "ocean_waves": wrap_svg(
        "Ombak Pantai",
        """
        <!-- Warm sun & rays -->
        <circle cx="178" cy="72" r="30" fill="url(#owSun)"/>
        <path d="M178 28 L178 18 M222 72 L232 72 M210 40 L218 32" stroke="#F59E0B" stroke-width="6"/>
        <!-- Seagull -->
        <path d="M52 72 Q66 56 80 72 Q94 56 108 72" fill="none" stroke="#475569" stroke-width="6"/>
        <!-- Back wave -->
        <path d="M22 140 Q62 102 102 140 T182 140 T234 140 L234 202 L22 202 Z" fill="url(#wave1)"/>
        <!-- Front wave -->
        <path d="M22 172 Q70 136 118 172 T210 172 L234 162 L234 208 Q128 236 22 208 Z" fill="url(#wave2)"/>
        <!-- Foam -->
        <path d="M46 138 Q72 122 98 138 M140 138 Q166 122 192 138" fill="none" stroke="#FFFFFF" stroke-width="8"/>
        <path d="M44 174 Q78 156 112 174" fill="none" stroke="#E0F2FE" stroke-width="8"/>
        """,
        defs="""    <linearGradient id="owSun" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="wave1" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#7DD3FC"/>
      <stop offset="100%" stop-color="#0EA5E9"/>
    </linearGradient>
    <linearGradient id="wave2" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0EA5E9"/>
      <stop offset="100%" stop-color="#0369A1"/>
    </linearGradient>""",
    ),
}


def main():
    for name, content in CATEGORIES.items():
        with open(os.path.join(ROOT, "categories", f"{name}.svg"), "w", encoding="utf-8") as f:
            f.write(content)
    for name, content in ITEMS.items():
        with open(os.path.join(ROOT, "items", f"{name}.svg"), "w", encoding="utf-8") as f:
            f.write(content)
    print(f"[generate-illustrations] Upgraded {len(CATEGORIES)} category SVGs and {len(ITEMS)} item SVGs.")


if __name__ == "__main__":
    main()
