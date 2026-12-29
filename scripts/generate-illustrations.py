#!/usr/bin/env python3
"""Generate 3 category SVGs and 15 bold-outline cartoon item SVGs for BunyiCeria."""
import os

ROOT = os.path.join(os.getcwd(), "public", "assets")
os.makedirs(os.path.join(ROOT, "categories"), exist_ok=True)
os.makedirs(os.path.join(ROOT, "items"), exist_ok=True)


def wrap_svg(title: str, body: str, bg: str = "none") -> str:
    bg_el = f'<circle cx="128" cy="128" r="110" fill="{bg}"/>' if bg != "none" else ""
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" '
        f'role="img" aria-label="{title}">\n'
        f'  {bg_el}\n'
        f'  <g stroke="#1E293B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">\n'
        f'    {body}\n'
        f'  </g>\n'
        f'</svg>\n'
    )


CATEGORIES = {
    "animals": wrap_svg(
        "Hewan",
        """
        <!-- Cute paw print -->
        <ellipse cx="128" cy="154" rx="52" ry="42" fill="#FBBF24"/>
        <ellipse cx="74" cy="106" rx="20" ry="25" transform="rotate(-18 74 106)" fill="#FBBF24"/>
        <ellipse cx="110" cy="76" rx="19" ry="25" transform="rotate(-6 110 76)" fill="#FBBF24"/>
        <ellipse cx="148" cy="76" rx="19" ry="25" transform="rotate(6 148 76)" fill="#FBBF24"/>
        <ellipse cx="184" cy="106" rx="20" ry="25" transform="rotate(18 184 106)" fill="#FBBF24"/>
        <ellipse cx="128" cy="156" rx="24" ry="18" fill="#FEF3C7" stroke="none"/>
        """,
        bg="#FEF3C7",
    ),
    "vehicles": wrap_svg(
        "Kendaraan",
        """
        <!-- Cheerful car icon -->
        <path d="M52 142 L68 92 Q74 78 92 78 L164 78 Q182 78 188 92 L204 142 Z" fill="#38BDF8"/>
        <rect x="38" y="128" width="180" height="50" rx="20" fill="#0EA5E9"/>
        <path d="M76 126 L86 96 Q90 90 100 90 L156 90 Q166 90 170 96 L180 126 Z" fill="#E0F2FE"/>
        <circle cx="84" cy="178" r="24" fill="#334155"/>
        <circle cx="84" cy="178" r="10" fill="#F8FAFC" stroke="none"/>
        <circle cx="172" cy="178" r="24" fill="#334155"/>
        <circle cx="172" cy="178" r="10" fill="#F8FAFC" stroke="none"/>
        <circle cx="58" cy="148" r="8" fill="#FDE047" stroke="none"/>
        <circle cx="198" cy="148" r="8" fill="#FDE047" stroke="none"/>
        """,
        bg="#E0F2FE",
    ),
    "home_nature": wrap_svg(
        "Rumah dan Alam",
        """
        <!-- Cozy house with sun -->
        <circle cx="182" cy="70" r="24" fill="#FDE047"/>
        <path d="M44 128 L128 62 L212 128 Z" fill="#F97316"/>
        <rect x="64" y="126" width="128" height="78" rx="10" fill="#A7F3D0"/>
        <rect x="108" y="150" width="40" height="54" rx="8" fill="#F59E0B"/>
        <circle cx="138" cy="178" r="4" fill="#1E293B" stroke="none"/>
        <rect x="76" y="142" width="22" height="22" rx="4" fill="#E0F2FE"/>
        <rect x="158" y="142" width="22" height="22" rx="4" fill="#E0F2FE"/>
        """,
        bg="#D1FAE5",
    ),
}

ITEMS = {
    "cat": wrap_svg(
        "Kucing",
        """
        <!-- Ears -->
        <path d="M58 112 L52 46 L108 76 Z" fill="#FB923C"/>
        <path d="M198 112 L204 46 L148 76 Z" fill="#FB923C"/>
        <path d="M68 98 L65 62 L94 79 Z" fill="#FBCFE8" stroke="none"/>
        <path d="M188 98 L191 62 L162 79 Z" fill="#FBCFE8" stroke="none"/>
        <!-- Face -->
        <ellipse cx="128" cy="142" rx="80" ry="70" fill="#FDBA74"/>
        <!-- Stripes -->
        <path d="M116 74 L128 96 L140 74" fill="none" stroke="#EA580C" stroke-width="8"/>
        <!-- Eyes -->
        <circle cx="96" cy="134" r="11" fill="#1E293B" stroke="none"/>
        <circle cx="92" cy="130" r="3.5" fill="#FFFFFF" stroke="none"/>
        <circle cx="160" cy="134" r="11" fill="#1E293B" stroke="none"/>
        <circle cx="156" cy="130" r="3.5" fill="#FFFFFF" stroke="none"/>
        <!-- Nose & Mouth -->
        <path d="M117 154 Q128 148 139 154 Q128 168 117 154 Z" fill="#F472B6" stroke-width="5"/>
        <path d="M128 163 Q116 178 104 170 M128 163 Q140 178 152 170" fill="none" stroke-width="6"/>
        <!-- Whiskers -->
        <path d="M40 144 L76 150 M38 164 L76 162 M216 144 L180 150 M218 164 L180 162" fill="none" stroke-width="6"/>
        """,
        bg="#FEF3C7",
    ),
    "dog": wrap_svg(
        "Anjing",
        """
        <!-- Floppy ears -->
        <ellipse cx="58" cy="136" rx="28" ry="52" transform="rotate(14 58 136)" fill="#92400E"/>
        <ellipse cx="198" cy="136" rx="28" ry="52" transform="rotate(-14 198 136)" fill="#92400E"/>
        <!-- Head -->
        <circle cx="128" cy="132" r="72" fill="#D97706"/>
        <!-- Snout -->
        <ellipse cx="128" cy="160" rx="42" ry="30" fill="#FEF3C7"/>
        <!-- Eyes -->
        <circle cx="98" cy="118" r="10" fill="#1E293B" stroke="none"/>
        <circle cx="95" cy="114" r="3.5" fill="#FFFFFF" stroke="none"/>
        <circle cx="158" cy="118" r="10" fill="#1E293B" stroke="none"/>
        <circle cx="155" cy="114" r="3.5" fill="#FFFFFF" stroke="none"/>
        <!-- Nose & Tongue -->
        <ellipse cx="128" cy="148" rx="14" ry="10" fill="#1E293B" stroke="none"/>
        <path d="M128 158 L128 172" fill="none" stroke-width="6"/>
        <path d="M114 174 Q128 198 142 174 Z" fill="#FB7185" stroke-width="5"/>
        <!-- Happy eyebrows -->
        <path d="M84 96 Q98 88 110 96 M146 96 Q158 88 172 96" fill="none" stroke-width="6"/>
        """,
        bg="#FEF3C7",
    ),
    "rooster": wrap_svg(
        "Ayam",
        """
        <!-- Comb -->
        <path d="M100 76 C92 42 122 36 128 58 C134 32 166 40 158 76 Z" fill="#EF4444"/>
        <!-- Body -->
        <path d="M58 174 C44 134 72 108 106 112 C110 78 154 70 172 96 C192 124 202 184 152 200 C102 214 68 200 58 174 Z" fill="#FEF9C3"/>
        <!-- Tail -->
        <path d="M62 152 C28 134 26 94 52 90 C44 114 58 134 76 136" fill="#F97316"/>
        <!-- Wing -->
        <path d="M102 148 Q128 192 160 154 Q134 132 102 148 Z" fill="#F59E0B"/>
        <!-- Eye -->
        <circle cx="152" cy="100" r="8" fill="#1E293B" stroke="none"/>
        <circle cx="150" cy="97" r="2.8" fill="#FFFFFF" stroke="none"/>
        <!-- Beak & Wattle -->
        <path d="M174 102 L208 114 L174 126 Z" fill="#F97316"/>
        <ellipse cx="176" cy="138" rx="9" ry="13" fill="#EF4444" stroke-width="5"/>
        <!-- Feet -->
        <path d="M116 202 L116 222 M104 222 L128 222 M148 202 L148 222 M136 222 L160 222" fill="none" stroke="#F97316" stroke-width="8"/>
        """,
        bg="#FEF3C7",
    ),
    "cow": wrap_svg(
        "Sapi",
        """
        <!-- Horns -->
        <path d="M78 76 Q64 46 88 58 Z" fill="#FDE68A"/>
        <path d="M178 76 Q192 46 168 58 Z" fill="#FDE68A"/>
        <!-- Ears -->
        <ellipse cx="52" cy="112" rx="28" ry="16" transform="rotate(-15 52 112)" fill="#FFFFFF"/>
        <ellipse cx="204" cy="112" rx="28" ry="16" transform="rotate(15 204 112)" fill="#FFFFFF"/>
        <!-- Head -->
        <rect x="64" y="68" width="128" height="128" rx="52" fill="#FFFFFF"/>
        <!-- Black spots -->
        <ellipse cx="92" cy="98" rx="26" ry="22" fill="#334155" stroke="none"/>
        <ellipse cx="166" cy="106" rx="18" ry="20" fill="#334155" stroke="none"/>
        <!-- Eyes -->
        <circle cx="98" cy="126" r="9" fill="#1E293B" stroke="none"/>
        <circle cx="95" cy="123" r="3" fill="#FFFFFF" stroke="none"/>
        <circle cx="158" cy="126" r="9" fill="#1E293B" stroke="none"/>
        <circle cx="155" cy="123" r="3" fill="#FFFFFF" stroke="none"/>
        <!-- Pink snout -->
        <ellipse cx="128" cy="168" rx="54" ry="34" fill="#FBCFE8"/>
        <ellipse cx="106" cy="164" rx="7" ry="10" fill="#9D174D" stroke="none"/>
        <ellipse cx="150" cy="164" rx="7" ry="10" fill="#9D174D" stroke="none"/>
        """,
        bg="#FEF3C7",
    ),
    "duck": wrap_svg(
        "Bebek",
        """
        <!-- Body -->
        <path d="M46 154 C48 118 88 122 116 122 L176 126 C204 128 212 162 192 186 C168 212 82 212 58 186 C48 176 46 164 46 154 Z" fill="#FDE047"/>
        <!-- Head -->
        <circle cx="148" cy="92" r="46" fill="#FDE047"/>
        <!-- Beak -->
        <path d="M188 86 Q226 88 222 104 Q218 118 184 110 Z" fill="#F97316"/>
        <!-- Eye -->
        <circle cx="160" cy="84" r="8" fill="#1E293B" stroke="none"/>
        <circle cx="158" cy="81" r="2.8" fill="#FFFFFF" stroke="none"/>
        <!-- Wing -->
        <path d="M84 148 Q128 192 160 156 Q128 138 84 148 Z" fill="#FACC15"/>
        <!-- Water ripple -->
        <path d="M36 206 Q72 194 108 206 T180 206 T220 206" fill="none" stroke="#38BDF8" stroke-width="8"/>
        """,
        bg="#FEF3C7",
    ),
    "car": wrap_svg(
        "Mobil",
        """
        <path d="M52 134 L72 80 Q78 66 96 66 L160 66 Q178 66 184 80 L204 134 Z" fill="#F87171"/>
        <rect x="34" y="122" width="188" height="58" rx="22" fill="#EF4444"/>
        <path d="M76 120 L88 86 Q92 80 102 80 L154 80 Q164 80 168 86 L180 120 Z" fill="#DBEAFE"/>
        <line x1="128" y1="80" x2="128" y2="120" stroke-width="6"/>
        <circle cx="82" cy="180" r="26" fill="#334155"/>
        <circle cx="82" cy="180" r="11" fill="#F8FAFC" stroke="none"/>
        <circle cx="174" cy="180" r="26" fill="#334155"/>
        <circle cx="174" cy="180" r="11" fill="#F8FAFC" stroke="none"/>
        <circle cx="52" cy="148" r="10" fill="#FDE047" stroke-width="5"/>
        <circle cx="204" cy="148" r="10" fill="#FDE047" stroke-width="5"/>
        """,
        bg="#E0F2FE",
    ),
    "train": wrap_svg(
        "Kereta Api",
        """
        <!-- Smoke puffs -->
        <circle cx="86" cy="54" r="16" fill="#FFFFFF"/>
        <circle cx="114" cy="40" r="14" fill="#FFFFFF"/>
        <!-- Funnel -->
        <rect x="66" y="76" width="28" height="44" rx="6" fill="#334155"/>
        <!-- Cabin -->
        <rect x="132" y="76" width="76" height="92" rx="14" fill="#3B82F6"/>
        <rect x="148" y="92" width="44" height="34" rx="6" fill="#E0F2FE"/>
        <!-- Boiler -->
        <rect x="44" y="114" width="118" height="58" rx="16" fill="#EF4444"/>
        <!-- Wheels -->
        <circle cx="72" cy="180" r="20" fill="#334155"/>
        <circle cx="72" cy="180" r="8" fill="#FDE047" stroke="none"/>
        <circle cx="122" cy="180" r="20" fill="#334155"/>
        <circle cx="122" cy="180" r="8" fill="#FDE047" stroke="none"/>
        <circle cx="176" cy="180" r="24" fill="#334155"/>
        <circle cx="176" cy="180" r="10" fill="#FDE047" stroke="none"/>
        <!-- Rail -->
        <line x1="28" y1="206" x2="228" y2="206" stroke="#64748B" stroke-width="8"/>
        """,
        bg="#E0F2FE",
    ),
    "airplane": wrap_svg(
        "Pesawat",
        """
        <!-- Tail -->
        <path d="M52 132 L40 82 L76 112 Z" fill="#F97316"/>
        <!-- Back wing -->
        <path d="M126 118 L158 66 L186 72 L156 122 Z" fill="#38BDF8"/>
        <!-- Fuselage -->
        <path d="M40 132 Q112 104 206 112 Q226 116 226 128 Q226 142 204 148 Q112 162 44 148 Z" fill="#FFFFFF"/>
        <!-- Windows -->
        <circle cx="118" cy="126" r="7" fill="#38BDF8" stroke-width="4"/>
        <circle cx="144" cy="124" r="7" fill="#38BDF8" stroke-width="4"/>
        <circle cx="170" cy="124" r="7" fill="#38BDF8" stroke-width="4"/>
        <!-- Front wing -->
        <path d="M108 140 L152 198 L182 194 L144 138 Z" fill="#0EA5E9"/>
        <!-- Stripe -->
        <path d="M196 116 L218 122 L214 138 L196 138 Z" fill="#F97316" stroke="none"/>
        """,
        bg="#E0F2FE",
    ),
    "motorcycle": wrap_svg(
        "Motor",
        """
        <!-- Wheels -->
        <circle cx="68" cy="168" r="32" fill="#334155"/>
        <circle cx="68" cy="168" r="14" fill="#E2E8F0" stroke="none"/>
        <circle cx="188" cy="168" r="32" fill="#334155"/>
        <circle cx="188" cy="168" r="14" fill="#E2E8F0" stroke="none"/>
        <!-- Frame -->
        <path d="M68 168 L112 126 L160 126 L188 168" fill="none" stroke="#334155" stroke-width="10"/>
        <!-- Body tank -->
        <path d="M98 112 Q128 96 158 112 L152 136 L104 136 Z" fill="#10B981"/>
        <!-- Seat -->
        <rect x="64" y="108" width="54" height="16" rx="8" fill="#1E293B"/>
        <!-- Handlebar -->
        <path d="M158 124 L172 82 L198 82" fill="none" stroke-width="10"/>
        <!-- Headlight -->
        <circle cx="184" cy="108" r="12" fill="#FDE047"/>
        """,
        bg="#E0F2FE",
    ),
    "ambulance": wrap_svg(
        "Ambulans",
        """
        <!-- Siren -->
        <rect x="116" y="64" width="28" height="20" rx="8" fill="#EF4444"/>
        <!-- Body -->
        <rect x="34" y="84" width="136" height="92" rx="14" fill="#FFFFFF"/>
        <!-- Cab -->
        <path d="M162 104 L198 104 Q212 104 218 122 L224 148 L224 176 L162 176 Z" fill="#FFFFFF"/>
        <path d="M174 114 L198 114 L208 140 L174 140 Z" fill="#BAE6FD"/>
        <!-- Red stripe -->
        <rect x="34" y="148" width="190" height="14" fill="#EF4444" stroke="none"/>
        <!-- Red cross -->
        <rect x="92" y="98" width="20" height="44" rx="4" fill="#EF4444" stroke="none"/>
        <rect x="80" y="110" width="44" height="20" rx="4" fill="#EF4444" stroke="none"/>
        <!-- Wheels -->
        <circle cx="80" cy="180" r="24" fill="#334155"/>
        <circle cx="80" cy="180" r="10" fill="#F8FAFC" stroke="none"/>
        <circle cx="186" cy="180" r="24" fill="#334155"/>
        <circle cx="186" cy="180" r="10" fill="#F8FAFC" stroke="none"/>
        """,
        bg="#E0F2FE",
    ),
    "rain": wrap_svg(
        "Hujan",
        """
        <!-- Cloud -->
        <path d="M68 136 C42 136 38 96 68 92 C74 58 124 48 146 72 C174 60 206 82 198 108 C222 114 216 136 188 136 Z" fill="#BAE6FD"/>
        <!-- Raindrops -->
        <path d="M84 156 Q68 184 84 196 Q100 184 84 156 Z" fill="#38BDF8"/>
        <path d="M128 168 Q112 196 128 208 Q144 196 128 168 Z" fill="#0EA5E9"/>
        <path d="M172 154 Q156 182 172 194 Q188 182 172 154 Z" fill="#38BDF8"/>
        """,
        bg="#D1FAE5",
    ),
    "doorbell": wrap_svg(
        "Bel Pintu",
        """
        <!-- Wall plate -->
        <rect x="74" y="42" width="108" height="172" rx="30" fill="#FDE68A"/>
        <!-- Inner frame -->
        <rect x="92" y="60" width="72" height="136" rx="20" fill="#FFFFFF"/>
        <!-- Press button -->
        <circle cx="128" cy="128" r="28" fill="#F97316"/>
        <circle cx="128" cy="128" r="14" fill="#FDE047" stroke="none"/>
        <!-- Sound waves -->
        <path d="M46 104 Q32 128 46 152 M210 104 Q224 128 210 152" fill="none" stroke="#10B981" stroke-width="10"/>
        """,
        bg="#D1FAE5",
    ),
    "alarm_clock": wrap_svg(
        "Jam Beker",
        """
        <!-- Legs -->
        <line x1="84" y1="186" x2="68" y2="212" stroke-width="10"/>
        <line x1="172" y1="186" x2="188" y2="212" stroke-width="10"/>
        <!-- Bells -->
        <path d="M54 96 A30 30 0 0 1 102 62 Z" fill="#FBBF24"/>
        <path d="M202 96 A30 30 0 0 0 154 62 Z" fill="#FBBF24"/>
        <!-- Hammer -->
        <line x1="128" y1="54" x2="128" y2="76" stroke-width="8"/>
        <circle cx="128" cy="50" r="8" fill="#EF4444"/>
        <!-- Clock body -->
        <circle cx="128" cy="136" r="68" fill="#F87171"/>
        <circle cx="128" cy="136" r="52" fill="#FFFFFF"/>
        <!-- Hands -->
        <line x1="128" y1="136" x2="128" y2="98" stroke-width="8"/>
        <line x1="128" y1="136" x2="156" y2="148" stroke-width="8"/>
        <circle cx="128" cy="136" r="7" fill="#1E293B" stroke="none"/>
        """,
        bg="#D1FAE5",
    ),
    "telephone": wrap_svg(
        "Telepon",
        """
        <!-- Base -->
        <path d="M52 178 Q58 118 128 118 Q198 118 204 178 Q206 198 184 198 L72 198 Q50 198 52 178 Z" fill="#34D399"/>
        <!-- Dial circle -->
        <circle cx="128" cy="158" r="28" fill="#FFFFFF"/>
        <circle cx="128" cy="144" r="4" fill="#1E293B" stroke="none"/>
        <circle cx="142" cy="158" r="4" fill="#1E293B" stroke="none"/>
        <circle cx="128" cy="172" r="4" fill="#1E293B" stroke="none"/>
        <circle cx="114" cy="158" r="4" fill="#1E293B" stroke="none"/>
        <!-- Handset -->
        <path d="M40 94 C40 60 216 60 216 94 L208 114 L172 110 L170 92 Q128 84 86 92 L84 110 L48 114 Z" fill="#10B981"/>
        <!-- Ring arcs -->
        <path d="M68 48 Q128 24 188 48" fill="none" stroke="#F59E0B" stroke-width="8"/>
        """,
        bg="#D1FAE5",
    ),
    "ocean_waves": wrap_svg(
        "Ombak Pantai",
        """
        <!-- Warm sun -->
        <circle cx="176" cy="76" r="26" fill="#FDE047"/>
        <!-- Back wave -->
        <path d="M28 144 Q64 112 100 144 T172 144 T228 144 L228 200 L28 200 Z" fill="#38BDF8"/>
        <!-- Front wave -->
        <path d="M28 172 Q72 140 116 172 T204 172 L228 164 L228 204 Q128 228 28 204 Z" fill="#0284C7"/>
        <!-- Foam highlights -->
        <path d="M52 142 Q76 128 100 142 M138 142 Q162 128 186 142" fill="none" stroke="#FFFFFF" stroke-width="7"/>
        <path d="M48 174 Q80 158 112 174" fill="none" stroke="#E0F2FE" stroke-width="7"/>
        """,
        bg="#D1FAE5",
    ),
}


def main():
    for name, content in CATEGORIES.items():
        p = os.path.join(ROOT, "categories", f"{name}.svg")
        with open(p, "w", encoding="utf-8") as f:
            f.write(content)
    for name, content in ITEMS.items():
        p = os.path.join(ROOT, "items", f"{name}.svg")
        with open(p, "w", encoding="utf-8") as f:
            f.write(content)
    print(f"[generate-illustrations] Wrote {len(CATEGORIES)} category SVGs and {len(ITEMS)} item SVGs.")


if __name__ == "__main__":
    main()
