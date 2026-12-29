#!/usr/bin/env python3
"""Generate 21 warm storybook-style 2D cartoon SVGs for the new BunyiCeria items."""
import os

ROOT = os.path.join(os.getcwd(), "public", "assets", "items")
os.makedirs(ROOT, exist_ok=True)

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


NEW_ITEMS = {
    "goat": wrap_svg(
        "Kambing",
        """
        <ellipse cx="128" cy="222" rx="68" ry="12" fill="#D97706" fill-opacity="0.2" stroke="none"/>
        <!-- Horns -->
        <path d="M90 74 Q74 36 56 46 Q72 60 80 82 Z" fill="#D6C2A5"/>
        <path d="M166 74 Q182 36 200 46 Q184 60 176 82 Z" fill="#D6C2A5"/>
        <!-- Ears -->
        <ellipse cx="52" cy="112" rx="26" ry="13" transform="rotate(14 52 112)" fill="#FFFDF8"/>
        <ellipse cx="204" cy="112" rx="26" ry="13" transform="rotate(-14 204 112)" fill="#FFFDF8"/>
        <!-- Beard -->
        <path d="M112 192 Q128 228 144 192 Z" fill="#F5E6D3"/>
        <!-- Head -->
        <path d="M68 106 Q68 62 128 62 Q188 62 188 106 L174 176 Q170 202 128 202 Q86 202 82 176 Z" fill="url(#goatFace)"/>
        <!-- Fluffy hair tuft -->
        <path d="M104 66 Q118 46 132 62 Q144 46 154 68 Z" fill="#FFFDF8"/>
        <!-- Eyes -->
        <circle cx="98" cy="122" r="11" fill="#3B2314" stroke="none"/>
        <circle cx="94" cy="118" r="3.8" fill="#FFFFFF" stroke="none"/>
        <circle cx="158" cy="122" r="11" fill="#3B2314" stroke="none"/>
        <circle cx="154" cy="118" r="3.8" fill="#FFFFFF" stroke="none"/>
        <!-- Cheeks -->
        <ellipse cx="78" cy="146" rx="13" ry="8" fill="#FB7185" fill-opacity="0.4" stroke="none"/>
        <ellipse cx="178" cy="146" rx="13" ry="8" fill="#FB7185" fill-opacity="0.4" stroke="none"/>
        <!-- Nose & Smile -->
        <path d="M116 156 Q128 148 140 156 Q128 168 116 156 Z" fill="#F4A6B8" stroke-width="5"/>
        <path d="M128 164 Q116 178 104 172 M128 164 Q140 178 152 172" fill="none" stroke-width="5.5"/>
        """,
        defs="""    <linearGradient id="goatFace" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F5EBD8"/>
    </linearGradient>""",
    ),
    "lion": wrap_svg(
        "Singa",
        """
        <ellipse cx="128" cy="224" rx="76" ry="12" fill="#65A30D" fill-opacity="0.18" stroke="none"/>
        <!-- Fluffy Mane -->
        <circle cx="128" cy="126" r="88" fill="url(#mane)"/>
        <circle cx="64" cy="82" r="24" fill="#EA580C" stroke-width="6"/>
        <circle cx="192" cy="82" r="24" fill="#EA580C" stroke-width="6"/>
        <circle cx="66" cy="84" r="11" fill="#FDBA74" stroke="none"/>
        <circle cx="190" cy="84" r="11" fill="#FDBA74" stroke="none"/>
        <!-- Inner face -->
        <circle cx="128" cy="134" r="64" fill="url(#lionFace)"/>
        <!-- Muzzle -->
        <ellipse cx="128" cy="158" rx="34" ry="24" fill="#FEF3C7" stroke="none"/>
        <!-- Eyes -->
        <circle cx="102" cy="124" r="11" fill="#3B2314" stroke="none"/>
        <circle cx="98" cy="120" r="3.8" fill="#FFFFFF" stroke="none"/>
        <circle cx="154" cy="124" r="11" fill="#3B2314" stroke="none"/>
        <circle cx="150" cy="120" r="3.8" fill="#FFFFFF" stroke="none"/>
        <!-- Rosy cheeks -->
        <ellipse cx="82" cy="144" rx="12" ry="7" fill="#FB7185" fill-opacity="0.4" stroke="none"/>
        <ellipse cx="174" cy="144" rx="12" ry="7" fill="#FB7185" fill-opacity="0.4" stroke="none"/>
        <!-- Nose & Smile -->
        <path d="M114 148 Q128 140 142 148 Q128 164 114 148 Z" fill="#4A2E1B" stroke="none"/>
        <path d="M128 160 Q116 174 106 168 M128 160 Q140 174 150 168" fill="none" stroke-width="5.5"/>
        <!-- Whiskers -->
        <path d="M84 156 L102 158 M172 156 L154 158" fill="none" stroke-width="4.5"/>
        """,
        defs="""    <linearGradient id="mane" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F59E0B"/>
      <stop offset="100%" stop-color="#C2410C"/>
    </linearGradient>
    <linearGradient id="lionFace" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FDE68A"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>""",
    ),
    "elephant": wrap_svg(
        "Gajah",
        """
        <ellipse cx="128" cy="224" rx="78" ry="12" fill="#475569" fill-opacity="0.18" stroke="none"/>
        <!-- Big ears -->
        <ellipse cx="52" cy="126" rx="38" ry="48" fill="url(#eleGrad)"/>
        <ellipse cx="204" cy="126" rx="38" ry="48" fill="url(#eleGrad)"/>
        <ellipse cx="56" cy="126" rx="22" ry="30" fill="#FBCFE8" stroke="none" fill-opacity="0.8"/>
        <ellipse cx="200" cy="126" rx="22" ry="30" fill="#FBCFE8" stroke="none" fill-opacity="0.8"/>
        <!-- Head -->
        <circle cx="128" cy="126" r="68" fill="url(#eleGrad)"/>
        <!-- Eyes -->
        <circle cx="98" cy="116" r="10" fill="#3B2314" stroke="none"/>
        <circle cx="95" cy="112" r="3.5" fill="#FFFFFF" stroke="none"/>
        <circle cx="158" cy="116" r="10" fill="#3B2314" stroke="none"/>
        <circle cx="155" cy="112" r="3.5" fill="#FFFFFF" stroke="none"/>
        <!-- Cheeks -->
        <ellipse cx="82" cy="138" rx="11" ry="7" fill="#FB7185" fill-opacity="0.38" stroke="none"/>
        <ellipse cx="174" cy="138" rx="11" ry="7" fill="#FB7185" fill-opacity="0.38" stroke="none"/>
        <!-- Happy Trunk -->
        <path d="M110 144 Q110 206 144 212 Q170 214 170 194 Q170 180 156 184 Q146 186 146 144 Z" fill="url(#eleGrad)"/>
        <path d="M118 164 L138 164 M118 180 L138 180" fill="none" stroke="#64748B" stroke-width="4.5"/>
        <!-- Little tusks -->
        <path d="M106 148 Q92 162 94 170 Q108 166 112 154 Z" fill="#FFFDF8" stroke-width="5"/>
        <path d="M150 148 Q164 162 162 170 Q148 166 144 154 Z" fill="#FFFDF8" stroke-width="5"/>
        """,
        defs="""    <linearGradient id="eleGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#CBD5E1"/>
      <stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>""",
    ),
    "frog": wrap_svg(
        "Katak",
        """
        <ellipse cx="128" cy="218" rx="82" ry="13" fill="#15803D" fill-opacity="0.2" stroke="none"/>
        <!-- Cute feet -->
        <ellipse cx="64" cy="202" rx="28" ry="14" fill="#4ADE80"/>
        <ellipse cx="192" cy="202" rx="28" ry="14" fill="#4ADE80"/>
        <!-- Big Eye Bumps -->
        <circle cx="80" cy="76" r="32" fill="url(#frogGrad)"/>
        <circle cx="176" cy="76" r="32" fill="url(#frogGrad)"/>
        <!-- Body/Head -->
        <ellipse cx="128" cy="144" rx="88" ry="64" fill="url(#frogGrad)"/>
        <!-- Belly -->
        <ellipse cx="128" cy="166" rx="58" ry="34" fill="#ECFCCB" stroke="none"/>
        <!-- Glossy Eyes -->
        <circle cx="80" cy="74" r="20" fill="#FFFFFF" stroke-width="5"/>
        <circle cx="82" cy="74" r="10" fill="#3B2314" stroke="none"/>
        <circle cx="78" cy="69" r="4" fill="#FFFFFF" stroke="none"/>
        <circle cx="176" cy="74" r="20" fill="#FFFFFF" stroke-width="5"/>
        <circle cx="174" cy="74" r="10" fill="#3B2314" stroke="none"/>
        <circle cx="170" cy="69" r="4" fill="#FFFFFF" stroke="none"/>
        <!-- Cheeks & Smile -->
        <ellipse cx="70" cy="134" rx="16" ry="9" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <ellipse cx="186" cy="134" rx="16" ry="9" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <path d="M90 132 Q128 164 166 132" fill="none" stroke-width="6.5"/>
        """,
        defs="""    <linearGradient id="frogGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#86EFAC"/>
      <stop offset="100%" stop-color="#22C55E"/>
    </linearGradient>""",
    ),
    "monkey": wrap_svg(
        "Monyet",
        """
        <ellipse cx="128" cy="222" rx="74" ry="12" fill="#92400E" fill-opacity="0.18" stroke="none"/>
        <!-- Ears -->
        <circle cx="48" cy="126" r="30" fill="#B45309"/>
        <circle cx="48" cy="126" r="17" fill="#FDE68A" stroke="none"/>
        <circle cx="208" cy="126" r="30" fill="#B45309"/>
        <circle cx="208" cy="126" r="17" fill="#FDE68A" stroke="none"/>
        <!-- Head -->
        <circle cx="128" cy="128" r="76" fill="url(#monkFur)"/>
        <!-- Hair tuft -->
        <path d="M114 54 Q128 32 142 54" fill="none" stroke="#92400E" stroke-width="9"/>
        <!-- Cream Face Heart -->
        <ellipse cx="102" cy="120" rx="34" ry="30" fill="#FEF3C7" stroke="none"/>
        <ellipse cx="154" cy="120" rx="34" ry="30" fill="#FEF3C7" stroke="none"/>
        <ellipse cx="128" cy="158" rx="54" ry="36" fill="#FEF3C7" stroke="none"/>
        <!-- Eyes -->
        <circle cx="102" cy="118" r="11" fill="#3B2314" stroke="none"/>
        <circle cx="98" cy="114" r="3.8" fill="#FFFFFF" stroke="none"/>
        <circle cx="154" cy="118" r="11" fill="#3B2314" stroke="none"/>
        <circle cx="150" cy="114" r="3.8" fill="#FFFFFF" stroke="none"/>
        <!-- Cheeks -->
        <ellipse cx="82" cy="142" rx="13" ry="8" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <ellipse cx="174" cy="142" rx="13" ry="8" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <!-- Nose & Big Smile -->
        <ellipse cx="128" cy="142" rx="9" ry="6" fill="#4A2E1B" stroke="none"/>
        <path d="M98 160 Q128 184 158 160" fill="none" stroke-width="6"/>
        """,
        defs="""    <linearGradient id="monkFur" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#92400E"/>
    </linearGradient>""",
    ),
    "owl": wrap_svg(
        "Burung Hantu",
        """
        <ellipse cx="128" cy="224" rx="64" ry="11" fill="#78350F" fill-opacity="0.2" stroke="none"/>
        <!-- Ear tufts -->
        <path d="M72 72 L56 38 L104 60 Z" fill="#B45309"/>
        <path d="M184 72 L200 38 L152 60 Z" fill="#B45309"/>
        <!-- Body -->
        <ellipse cx="128" cy="138" rx="76" ry="82" fill="url(#owlBody)"/>
        <!-- Belly -->
        <ellipse cx="128" cy="166" rx="50" ry="44" fill="#FEF3C7" stroke="none"/>
        <path d="M104 158 Q114 168 124 158 M132 158 Q142 168 152 158 M116 178 Q128 188 140 178" fill="none" stroke="#D97706" stroke-width="5"/>
        <!-- Wings -->
        <path d="M56 128 Q34 156 58 192 Q78 176 74 134 Z" fill="#92400E"/>
        <path d="M200 128 Q222 156 198 192 Q178 176 182 134 Z" fill="#92400E"/>
        <!-- Big warm eyes -->
        <circle cx="98" cy="108" r="28" fill="#FFFDF8" stroke-width="6"/>
        <circle cx="158" cy="108" r="28" fill="#FFFDF8" stroke-width="6"/>
        <circle cx="98" cy="108" r="13" fill="#3B2314" stroke="none"/>
        <circle cx="93" cy="103" r="4.5" fill="#FFFFFF" stroke="none"/>
        <circle cx="158" cy="108" r="13" fill="#3B2314" stroke="none"/>
        <circle cx="153" cy="103" r="4.5" fill="#FFFFFF" stroke="none"/>
        <!-- Beak -->
        <path d="M116 126 L140 126 L128 148 Z" fill="#F59E0B"/>
        <!-- Feet -->
        <path d="M102 214 L102 226 M114 214 L118 226 M142 214 L138 226 M154 214 L154 226" fill="none" stroke="#F59E0B" stroke-width="7"/>
        """,
        defs="""    <linearGradient id="owlBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#D97706"/>
      <stop offset="100%" stop-color="#92400E"/>
    </linearGradient>""",
    ),
    "bird": wrap_svg(
        "Burung",
        """
        <ellipse cx="128" cy="220" rx="64" ry="11" fill="#0284C7" fill-opacity="0.18" stroke="none"/>
        <!-- Branch -->
        <path d="M32 204 Q128 190 224 202" fill="none" stroke="#92400E" stroke-width="11"/>
        <!-- Tail -->
        <path d="M58 148 L22 128 L34 170 Z" fill="#0284C7"/>
        <!-- Body -->
        <path d="M52 146 C52 88 112 62 156 80 C192 94 206 140 184 174 C162 204 72 204 52 146 Z" fill="url(#birdBody)"/>
        <!-- Yellow Belly -->
        <path d="M98 146 C128 142 162 148 176 168 C154 196 102 194 98 146 Z" fill="#FEF08A" stroke="none"/>
        <!-- Wing -->
        <path d="M78 134 Q112 108 144 136 Q118 172 78 134 Z" fill="#0284C7"/>
        <!-- Beak -->
        <path d="M188 108 L226 120 L188 132 Z" fill="#F97316"/>
        <!-- Eye -->
        <circle cx="164" cy="108" r="10" fill="#3B2314" stroke="none"/>
        <circle cx="161" cy="104" r="3.5" fill="#FFFFFF" stroke="none"/>
        <!-- Rosy cheek -->
        <ellipse cx="152" cy="128" rx="10" ry="6" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <!-- Tiny music note -->
        <path d="M210 64 L210 42 L228 36 L228 58" fill="none" stroke="#F59E0B" stroke-width="5"/>
        <circle cx="204" cy="64" r="6" fill="#F59E0B" stroke="none"/>
        <circle cx="222" cy="58" r="6" fill="#F59E0B" stroke="none"/>
        """,
        defs="""    <linearGradient id="birdBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0EA5E9"/>
    </linearGradient>""",
    ),
    "ship": wrap_svg(
        "Kapal Laut",
        """
        <!-- Puff of cloud -->
        <circle cx="116" cy="48" r="16" fill="#FFFFFF" stroke-width="5"/>
        <circle cx="136" cy="36" r="14" fill="#FFFFFF" stroke-width="5"/>
        <!-- Funnel -->
        <rect x="108" y="68" width="34" height="46" rx="8" fill="#EF4444"/>
        <rect x="108" y="82" width="34" height="12" fill="#FEF08A" stroke="none"/>
        <!-- Cabin -->
        <rect x="66" y="106" width="124" height="48" rx="14" fill="#FFFDF8"/>
        <circle cx="96" cy="130" r="10" fill="#BAE6FD" stroke-width="5"/>
        <circle cx="128" cy="130" r="10" fill="#BAE6FD" stroke-width="5"/>
        <circle cx="160" cy="130" r="10" fill="#BAE6FD" stroke-width="5"/>
        <!-- Hull -->
        <path d="M30 144 L226 144 L204 202 L52 202 Z" fill="url(#shipHull)"/>
        <path d="M40 166 L216 166" fill="none" stroke="#FFFFFF" stroke-opacity="0.5" stroke-width="7"/>
        <!-- Ocean Waves -->
        <path d="M18 206 Q54 190 90 206 T162 206 T238 206" fill="none" stroke="#0EA5E9" stroke-width="11"/>
        <path d="M28 224 Q68 210 108 224 T188 224 T230 224" fill="none" stroke="#7DD3FC" stroke-width="8"/>
        """,
        defs="""    <linearGradient id="shipHull" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#38BDF8"/>
      <stop offset="100%" stop-color="#0369A1"/>
    </linearGradient>""",
    ),
    "thunder": wrap_svg(
        "Guntur",
        """
        <!-- Cozy Lightning Bolt -->
        <path d="M138 118 L104 176 L132 176 L116 226 L166 160 L136 160 Z" fill="url(#boltGrad)"/>
        <!-- Fluffy Cloud -->
        <path d="M58 134 C26 134 22 86 58 82 C66 38 128 26 154 58 C188 42 226 72 214 104 C240 112 232 134 198 134 Z" fill="url(#stormCloud)"/>
        <!-- Friendly smiling face on cloud -->
        <circle cx="104" cy="94" r="7" fill="#4A2E1B" stroke="none"/>
        <circle cx="152" cy="94" r="7" fill="#4A2E1B" stroke="none"/>
        <ellipse cx="88" cy="108" rx="9" ry="5" fill="#FB7185" fill-opacity="0.4" stroke="none"/>
        <ellipse cx="168" cy="108" rx="9" ry="5" fill="#FB7185" fill-opacity="0.4" stroke="none"/>
        <path d="M116 106 Q128 118 140 106" fill="none" stroke-width="5"/>
        """,
        defs="""    <linearGradient id="stormCloud" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F1F5F9"/>
      <stop offset="100%" stop-color="#94A3B8"/>
    </linearGradient>
    <linearGradient id="boltGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>""",
    ),
    "drum": wrap_svg(
        "Drum",
        """
        <ellipse cx="128" cy="214" rx="80" ry="13" fill="#7E22CE" fill-opacity="0.18" stroke="none"/>
        <!-- Drumsticks -->
        <line x1="60" y1="42" x2="152" y2="102" stroke="#D97706" stroke-width="10"/>
        <circle cx="156" cy="104" r="8" fill="#FEF3C7" stroke-width="4"/>
        <line x1="196" y1="42" x2="104" y2="102" stroke="#D97706" stroke-width="10"/>
        <circle cx="100" cy="104" r="8" fill="#FEF3C7" stroke-width="4"/>
        <!-- Drum body -->
        <path d="M46 114 L46 178 Q128 214 210 178 L210 114 Z" fill="url(#drumBody)"/>
        <!-- Zigzag lacing -->
        <path d="M60 128 L86 184 L112 132 L144 186 L170 132 L196 180" fill="none" stroke="#FEF08A" stroke-width="6"/>
        <!-- Drum rim/top -->
        <ellipse cx="128" cy="114" rx="82" ry="26" fill="#FFFDF8"/>
        <ellipse cx="128" cy="114" rx="68" ry="18" fill="#FEF3C7" stroke="none"/>
        """,
        defs="""    <linearGradient id="drumBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#F87171"/>
      <stop offset="100%" stop-color="#DC2626"/>
    </linearGradient>""",
    ),
    "guitar": wrap_svg(
        "Gitar",
        """
        <ellipse cx="128" cy="222" rx="62" ry="11" fill="#7E22CE" fill-opacity="0.16" stroke="none"/>
        <g transform="rotate(-38 128 130)">
          <!-- Neck & Headstock -->
          <rect x="114" y="20" width="28" height="104" rx="6" fill="#92400E"/>
          <rect x="108" y="8" width="40" height="32" rx="8" fill="#78350F"/>
          <!-- Body -->
          <circle cx="128" cy="128" r="38" fill="url(#woodGrad)"/>
          <circle cx="128" cy="176" r="52" fill="url(#woodGrad)"/>
          <!-- Smooth join -->
          <rect x="92" y="128" width="72" height="48" fill="url(#woodGrad)" stroke="none"/>
          <!-- Sound hole -->
          <circle cx="128" cy="144" r="20" fill="#4A2E1B"/>
          <!-- Bridge -->
          <rect x="106" y="182" width="44" height="12" rx="5" fill="#78350F"/>
          <!-- Strings -->
          <line x1="120" y1="24" x2="120" y2="184" stroke="#FEF08A" stroke-width="2.5"/>
          <line x1="128" y1="24" x2="128" y2="184" stroke="#FEF08A" stroke-width="2.5"/>
          <line x1="136" y1="24" x2="136" y2="184" stroke="#FEF08A" stroke-width="2.5"/>
        </g>
        """,
        defs="""    <linearGradient id="woodGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FBBF24"/>
      <stop offset="100%" stop-color="#D97706"/>
    </linearGradient>""",
    ),
    "piano": wrap_svg(
        "Piano",
        """
        <ellipse cx="128" cy="222" rx="88" ry="12" fill="#7E22CE" fill-opacity="0.16" stroke="none"/>
        <!-- Body -->
        <rect x="36" y="54" width="184" height="156" rx="22" fill="url(#pianoBody)"/>
        <!-- Top lid accent -->
        <rect x="44" y="64" width="168" height="58" rx="12" fill="#FFFDF8" fill-opacity="0.14" stroke="none"/>
        <!-- Keyboard tray -->
        <rect x="28" y="132" width="200" height="58" rx="10" fill="#FFFFFF"/>
        <!-- White key lines -->
        <line x1="56" y1="132" x2="56" y2="190" stroke-width="4"/>
        <line x1="84" y1="132" x2="84" y2="190" stroke-width="4"/>
        <line x1="112" y1="132" x2="112" y2="190" stroke-width="4"/>
        <line x1="140" y1="132" x2="140" y2="190" stroke-width="4"/>
        <line x1="168" y1="132" x2="168" y2="190" stroke-width="4"/>
        <line x1="196" y1="132" x2="196" y2="190" stroke-width="4"/>
        <!-- Black keys -->
        <rect x="48" y="132" width="16" height="34" rx="4" fill="#3B2314" stroke="none"/>
        <rect x="76" y="132" width="16" height="34" rx="4" fill="#3B2314" stroke="none"/>
        <rect x="132" y="132" width="16" height="34" rx="4" fill="#3B2314" stroke="none"/>
        <rect x="160" y="132" width="16" height="34" rx="4" fill="#3B2314" stroke="none"/>
        <rect x="188" y="132" width="16" height="34" rx="4" fill="#3B2314" stroke="none"/>
        <!-- Music note on top -->
        <circle cx="116" cy="100" r="8" fill="#FEF08A" stroke="none"/>
        <circle cx="144" cy="94" r="8" fill="#FEF08A" stroke="none"/>
        <path d="M123 100 L123 76 L151 70 L151 94" fill="none" stroke="#FEF08A" stroke-width="6"/>
        """,
        defs="""    <linearGradient id="pianoBody" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#A855F7"/>
      <stop offset="100%" stop-color="#7E22CE"/>
    </linearGradient>""",
    ),
    "trumpet": wrap_svg(
        "Terompet",
        """
        <ellipse cx="128" cy="212" rx="76" ry="11" fill="#7E22CE" fill-opacity="0.16" stroke="none"/>
        <g transform="rotate(-18 128 128)">
          <!-- Bell -->
          <path d="M162 114 Q198 110 218 76 L218 180 Q198 146 162 142 Z" fill="url(#brass)"/>
          <!-- Tube -->
          <rect x="34" y="114" width="132" height="28" rx="12" fill="url(#brass)"/>
          <!-- Mouthpiece -->
          <rect x="20" y="106" width="18" height="44" rx="6" fill="#FDE68A"/>
          <!-- Valves -->
          <rect x="82" y="84" width="16" height="44" rx="6" fill="#FBBF24"/>
          <rect x="106" y="84" width="16" height="44" rx="6" fill="#FBBF24"/>
          <rect x="130" y="84" width="16" height="44" rx="6" fill="#FBBF24"/>
          <!-- Lower loop -->
          <path d="M74 142 L74 166 Q104 182 138 166 L138 142" fill="none" stroke="#D97706" stroke-width="11"/>
        </g>
        <!-- Sound sparkles -->
        <path d="M214 60 L232 48 M228 88 L244 88 M224 116 L240 128" fill="none" stroke="#F59E0B" stroke-width="6"/>
        """,
        defs="""    <linearGradient id="brass" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>""",
    ),
    "bell": wrap_svg(
        "Lonceng",
        """
        <ellipse cx="128" cy="222" rx="64" ry="12" fill="#7E22CE" fill-opacity="0.16" stroke="none"/>
        <!-- Motion lines -->
        <path d="M40 96 Q24 128 40 160 M216 96 Q232 128 216 160" fill="none" stroke="#F59E0B" stroke-width="7"/>
        <!-- Wooden handle -->
        <rect x="114" y="28" width="28" height="48" rx="14" fill="#92400E"/>
        <!-- Clapper -->
        <circle cx="128" cy="196" r="18" fill="#D97706"/>
        <!-- Bell dome -->
        <path d="M56 184 Q58 84 128 74 Q198 84 200 184 Q206 196 190 196 L66 196 Q50 196 56 184 Z" fill="url(#bellGold)"/>
        <!-- Shine -->
        <path d="M90 106 Q84 134 86 164" fill="none" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="8"/>
        """,
        defs="""    <linearGradient id="bellGold" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#F59E0B"/>
    </linearGradient>""",
    ),
    "maracas": wrap_svg(
        "Marakas",
        """
        <ellipse cx="128" cy="222" rx="68" ry="11" fill="#7E22CE" fill-opacity="0.16" stroke="none"/>
        <!-- Left maraca -->
        <g transform="rotate(-24 94 128)">
          <rect x="82" y="138" width="24" height="72" rx="10" fill="#D97706"/>
          <ellipse cx="94" cy="96" rx="40" ry="50" fill="#FB7185"/>
          <path d="M56 96 L132 96" stroke="#FEF08A" stroke-width="11"/>
          <path d="M62 116 L126 116" stroke="#38BDF8" stroke-width="8"/>
        </g>
        <!-- Right maraca -->
        <g transform="rotate(24 162 128)">
          <rect x="150" y="138" width="24" height="72" rx="10" fill="#D97706"/>
          <ellipse cx="162" cy="96" rx="40" ry="50" fill="#34D399"/>
          <path d="M124 96 L200 96" stroke="#FEF08A" stroke-width="11"/>
          <path d="M130 116 L194 116" stroke="#FB7185" stroke-width="8"/>
        </g>
        <!-- Shake sparkles -->
        <path d="M36 62 L24 52 M220 62 L232 52" stroke="#A855F7" stroke-width="6"/>
        """,
    ),
    "laugh": wrap_svg(
        "Tertawa",
        """
        <ellipse cx="128" cy="222" rx="70" ry="12" fill="#E11D48" fill-opacity="0.16" stroke="none"/>
        <circle cx="128" cy="128" r="82" fill="url(#happyFace)"/>
        <!-- Happy squinted eyes -->
        <path d="M78 112 Q94 94 110 112" fill="none" stroke-width="8"/>
        <path d="M146 112 Q162 94 178 112" fill="none" stroke-width="8"/>
        <!-- Rosy cheeks -->
        <ellipse cx="74" cy="136" rx="15" ry="9" fill="#FB7185" fill-opacity="0.5" stroke="none"/>
        <ellipse cx="182" cy="136" rx="15" ry="9" fill="#FB7185" fill-opacity="0.5" stroke="none"/>
        <!-- Big laughing mouth -->
        <path d="M84 140 Q128 202 172 140 Z" fill="#E11D48"/>
        <path d="M98 144 L158 144" stroke="#FFFFFF" stroke-width="8"/>
        <!-- Joy tears -->
        <path d="M46 122 Q30 140 46 146 Q62 140 46 122 Z" fill="#38BDF8" stroke-width="4.5"/>
        <path d="M210 122 Q194 140 210 146 Q226 140 210 122 Z" fill="#38BDF8" stroke-width="4.5"/>
        """,
        defs="""    <linearGradient id="happyFace" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>""",
    ),
    "clap": wrap_svg(
        "Tepuk Tangan",
        """
        <ellipse cx="128" cy="222" rx="72" ry="12" fill="#E11D48" fill-opacity="0.16" stroke="none"/>
        <!-- Sparkle bursts -->
        <path d="M128 26 L128 46 M72 48 L88 62 M184 48 L168 62" stroke="#F59E0B" stroke-width="7"/>
        <!-- Left hand -->
        <path d="M64 190 L46 122 Q44 106 60 106 Q74 106 76 124 L82 90 Q84 74 100 76 Q112 78 112 96 L114 146 L108 196 Z" fill="#FDE68A"/>
        <!-- Right hand -->
        <path d="M192 190 L210 122 Q212 106 196 106 Q182 106 180 124 L174 90 Q172 74 156 76 Q144 78 144 96 L142 146 L148 196 Z" fill="#FCD34D"/>
        <!-- Impact star -->
        <circle cx="128" cy="112" r="10" fill="#FB7185" stroke="none"/>
        """,
    ),
    "sneeze": wrap_svg(
        "Bersin",
        """
        <ellipse cx="128" cy="222" rx="70" ry="12" fill="#E11D48" fill-opacity="0.16" stroke="none"/>
        <circle cx="128" cy="128" r="82" fill="url(#sneezeFace)"/>
        <!-- Squinted eyes -->
        <path d="M78 102 L106 116 L78 126" fill="none" stroke-width="7.5"/>
        <path d="M178 102 L150 116 L178 126" fill="none" stroke-width="7.5"/>
        <!-- Rosy nose -->
        <ellipse cx="128" cy="134" rx="14" ry="10" fill="#FB7185" stroke-width="5"/>
        <!-- Cute tissue puff -->
        <path d="M84 158 Q128 142 172 158 L184 206 Q128 218 72 206 Z" fill="#FFFFFF"/>
        <!-- Little puff clouds -->
        <circle cx="204" cy="164" r="10" fill="#E0F2FE" stroke-width="4.5"/>
        <circle cx="226" cy="148" r="8" fill="#E0F2FE" stroke-width="4.5"/>
        """,
        defs="""    <linearGradient id="sneezeFace" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>""",
    ),
    "whistle": wrap_svg(
        "Siul",
        """
        <ellipse cx="128" cy="222" rx="70" ry="12" fill="#E11D48" fill-opacity="0.16" stroke="none"/>
        <circle cx="118" cy="132" r="78" fill="url(#whisFace)"/>
        <!-- Happy closed eyes -->
        <path d="M76 114 Q92 102 108 114" fill="none" stroke-width="7"/>
        <path d="M128 114 Q144 102 160 114" fill="none" stroke-width="7"/>
        <!-- Cheeks -->
        <ellipse cx="74" cy="142" rx="13" ry="8" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <ellipse cx="164" cy="142" rx="13" ry="8" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <!-- Puckered whistle mouth -->
        <circle cx="136" cy="162" r="12" fill="#FB7185"/>
        <!-- Floating musical notes -->
        <path d="M200 100 L200 66 L226 58 L226 92" fill="none" stroke="#0EA5E9" stroke-width="6"/>
        <circle cx="192" cy="100" r="8" fill="#0EA5E9" stroke="none"/>
        <circle cx="218" cy="92" r="8" fill="#0EA5E9" stroke="none"/>
        <circle cx="214" cy="140" r="6" fill="#F43F5E" stroke="none"/>
        <path d="M220 140 L220 118" stroke="#F43F5E" stroke-width="5"/>
        """,
        defs="""    <linearGradient id="whisFace" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>""",
    ),
    "footsteps": wrap_svg(
        "Langkah Kaki",
        """
        <!-- Trail dots -->
        <circle cx="62" cy="212" r="7" fill="#FB7185" stroke="none" fill-opacity="0.5"/>
        <circle cx="194" cy="176" r="7" fill="#38BDF8" stroke="none" fill-opacity="0.5"/>
        <!-- Left shoe print -->
        <g transform="rotate(-14 86 122)">
          <ellipse cx="86" cy="106" rx="34" ry="48" fill="#FB7185"/>
          <ellipse cx="86" cy="178" rx="26" ry="28" fill="#FB7185"/>
          <ellipse cx="86" cy="106" rx="18" ry="26" fill="#FFFFFF" fill-opacity="0.35" stroke="none"/>
        </g>
        <!-- Right shoe print -->
        <g transform="rotate(14 170 96)">
          <ellipse cx="170" cy="80" rx="34" ry="48" fill="#38BDF8"/>
          <ellipse cx="170" cy="152" rx="26" ry="28" fill="#38BDF8"/>
          <ellipse cx="170" cy="80" rx="18" ry="26" fill="#FFFFFF" fill-opacity="0.35" stroke="none"/>
        </g>
        """,
    ),
    "yawn": wrap_svg(
        "Menguap",
        """
        <ellipse cx="128" cy="222" rx="70" ry="12" fill="#E11D48" fill-opacity="0.16" stroke="none"/>
        <circle cx="128" cy="128" r="82" fill="url(#yawnFace)"/>
        <!-- Sleepy closed eyes -->
        <path d="M78 112 Q94 126 110 112" fill="none" stroke-width="7"/>
        <path d="M146 112 Q162 126 178 112" fill="none" stroke-width="7"/>
        <!-- Rosy cheeks -->
        <ellipse cx="74" cy="138" rx="13" ry="8" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <ellipse cx="182" cy="138" rx="13" ry="8" fill="#FB7185" fill-opacity="0.45" stroke="none"/>
        <!-- Big sleepy oval yawn mouth -->
        <ellipse cx="128" cy="164" rx="22" ry="30" fill="#E11D48"/>
        <!-- Little Zzz bubbles -->
        <path d="M196 64 L216 64 L196 84 L216 84" fill="none" stroke="#8B5CF6" stroke-width="6"/>
        <path d="M220 34 L234 34 L220 48 L234 48" fill="none" stroke="#A78BFA" stroke-width="5"/>
        """,
        defs="""    <linearGradient id="yawnFace" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#FEF08A"/>
      <stop offset="100%" stop-color="#FBBF24"/>
    </linearGradient>""",
    ),
}


def main():
    for name, content in NEW_ITEMS.items():
        with open(os.path.join(ROOT, f"{name}.svg"), "w", encoding="utf-8") as f:
            f.write(content)
    print(f"[generate-new-illustrations] Generated {len(NEW_ITEMS)} storybook SVGs.")


if __name__ == "__main__":
    main()
