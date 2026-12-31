/* The icons for prayers that repeat: the same drawings as in Rose Garden of Mary */
// Each is the inside of a drawing centred on 0,0 and 52 across. The hp-o, hp-i and hp-c classes are coloured in 0070-bead-rows.css.
// The Hail Mary’s rose: five outer petals, five inner, and the heart
function roseIcon() {
  let o = '',
    n = '';
  for (let k = 0; k < 5; k++)
    o += `<ellipse class="hp-o" cx="0" cy="-11" rx="11" ry="13" transform="rotate(${k * 72})"/>`;
  for (let k = 0; k < 5; k++)
    n += `<ellipse class="hp-i" cx="0" cy="-6" rx="6.5" ry="8.5" transform="rotate(${k * 72 + 36})"/>`;
  return o + n + `<path class="hp-c" d="M0,-3 C4,-3 4,3 0,3 C-5,3 -5,-5 1,-6 C7,-6 8,4 1,7"/>`;
}
const BEAD_ICONS = {
  'sign-of-the-cross': `<circle class="hp-i" r="23"/><path class="hp-o" d="M-3.5,-17 h7 v10 h10 v7 h-10 v18 h-7 v-18 h-10 v-7 h10z"/>`,
  'apostles-creed': `<circle class="hp-c" cx="0" cy="-21" r="3.5"/><path class="hp-o" d="M-3.5,-17 h7 v9 h11 v7 h-11 v26 h-7 v-26 h-11 v-7 h11z"/><circle class="hp-i" cx="0" cy="-4.5" r="2.6"/>`,
  'our-father': `<circle class="hp-i" r="24"/><g transform="scale(.7) translate(0,2)"><path class="hp-o" d="M1,-24 C5,-23 7,-18 8,-11 L10.5,3 C11.2,7 12.5,9.5 15,11.5 L9.5,18.5 L1,12 Z"/><path class="hp-o" d="M-1,-24 C-5,-23 -7,-18 -8,-11 L-10.5,3 C-11.2,7 -12.5,9.5 -15,11.5 L-9.5,18.5 L-1,12 Z"/><path class="hp-i" d="M9.5,18.5 L15,11.5 L21,16 L15.5,23 Z"/><path class="hp-i" d="M-9.5,18.5 L-15,11.5 L-21,16 L-15.5,23 Z"/></g>`,
  'hail-mary': roseIcon(),
  'glory-be': `<path class="hp-o" d="M-4,-23 h8 v10 h11 v8 h-11 v28 h-8 v-28 h-11 v-8 h11z"/>`,
  'fatima-o-my-jesus': `<path class="hp-o" d="M0,20 C-21,5 -21,-12 -9,-12 C-4,-12 -1,-9 0,-6 C1,-9 4,-12 9,-12 C21,-12 21,5 0,20Z"/><path class="hp-i" d="M0,-9 C-5,-14 -3,-19 0,-25 C3,-19 5,-14 0,-9Z"/>`,
  'fatima-pardon': `<circle class="hp-c" cx="0" cy="-17" r="5"/><path class="hp-o" d="M-2,14 C-6,0 -14,-8 -24,-12 C-22,0 -16,10 -2,14Z"/><path class="hp-o" d="M2,14 C6,0 14,-8 24,-12 C22,0 16,10 2,14Z"/><path class="hp-i" d="M0,-9 C3,-9 4,-6 4,-2 L3,12 L-3,12 L-4,-2 C-4,-6 -3,-9 0,-9Z"/>`,
  'hail-holy-queen': `<path class="hp-o" d="M-20,10 L-23,-13 L-11,-2 L0,-19 L11,-2 L23,-13 L20,10Z"/><path class="hp-i" d="M-20,10 h40 v8 h-40z"/>`,
  rosary: `<circle class="hp-c" cx="0" cy="-9" r="13"/>${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<circle class="hp-i" cx="${(13 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" cy="${(-9 - 13 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" r="3.4"/>`).join('')}<path class="hp-c" d="M0,4 v4"/><path class="hp-o" d="M-2.5,8 h5 v5 h5 v5 h-5 v7 h-5 v-7 h-5 v-5 h5z"/>`,
  // drawn for this app: three joined rings, a flame, a chalice with the Host, a heart with rays, a lily
  trinity: `<circle class="hp-c" cx="0" cy="-8" r="11"/><circle class="hp-c" cx="-7.5" cy="5" r="11"/><circle class="hp-c" cx="7.5" cy="5" r="11"/><circle class="hp-i" cx="0" cy="0.5" r="3.5"/>`,
  flame: `<path class="hp-o" d="M0,22 C-11,22 -16,14 -14,5 C-12,-4 -4,-8 -3,-23 C7,-17 16,-6 15,6 C14,16 8,22 0,22Z"/><path class="hp-i" d="M0,20 C-6,20 -8,15 -6,10 C-5,6 -1,4 0,-3 C5,2 8,7 7,12 C6,17 4,20 0,20Z"/>`,
  chalice: `<circle class="hp-i" cx="0" cy="-15" r="8"/><path class="hp-o" d="M-13,-5 H13 C13,5 7,10 2.5,11 V17 H9 V22 H-9 V17 H-2.5 V11 C-7,10 -13,5 -13,-5Z"/>`,
  mercy: `<path class="hp-c" d="M-7,10 L-15,23 M0,12 V24 M7,10 L15,23"/><path class="hp-o" d="M0,9 C-20,-5 -20,-21 -9,-21 C-4,-21 -1,-18 0,-15 C1,-18 4,-21 9,-21 C20,-21 20,-5 0,9Z"/>`,
  lily: `<path class="hp-c" d="M0,25 V0"/><path class="hp-i" d="M0,16 C-8,13 -13,7 -15,0 C-7,2 -2,8 0,16Z"/><path class="hp-i" d="M0,11 C8,8 13,2 15,-5 C7,-3 2,3 0,11Z"/><path class="hp-o" d="M0,0 C-6,-6 -6,-17 0,-25 C6,-17 6,-6 0,0Z"/><path class="hp-o" d="M0,0 C-7,-2 -15,-7 -18,-16 C-10,-16 -4,-11 0,0Z"/><path class="hp-o" d="M0,0 C7,-2 15,-7 18,-16 C10,-16 4,-11 0,0Z"/>`,
  book: `<path class="hp-o" d="M0,-12 C-6,-17 -16,-18 -23,-15 V15 C-16,12 -6,13 0,18Z"/><path class="hp-o" d="M0,-12 C6,-17 16,-18 23,-15 V15 C16,12 6,13 0,18Z"/><path class="hp-c" d="M-17,-6 C-12,-8 -7,-8 -4,-6 M-17,1 C-12,-1 -7,-1 -4,1 M4,-6 C7,-8 12,-8 17,-6 M4,1 C7,-1 12,-1 17,1"/>`,
};
