//! Génère une couverture SVG unique par projet, à la construction du site.
//! Entrée (stdin) : une ligne « id<TAB>catégorie » par projet.
//! Sortie (stdout) : un objet JSON { id: "<svg…>" }.
//! Le motif dépend de la catégorie ; ses détails sont tirés d'un générateur pseudo-aléatoire
//! initialisé par l'identifiant du projet, donc stable d'une construction à l'autre.
use std::fmt::Write as _;
use std::io::{self, Read};

struct Rng(u32);
impl Rng {
    fn new(seed: &str) -> Self {
        let mut h: u32 = 2_166_136_261; // FNV-1a
        for b in seed.bytes() { h = (h ^ b as u32).wrapping_mul(16_777_619); }
        Rng(h)
    }
    fn next(&mut self) -> f32 { // mulberry32
        self.0 = self.0.wrapping_add(0x6D2B_79F5);
        let mut t = self.0;
        t = (t ^ (t >> 15)).wrapping_mul(t | 1);
        t ^= t.wrapping_add((t ^ (t >> 7)).wrapping_mul(t | 61));
        ((t ^ (t >> 14)) as f64 / 4_294_967_296.0) as f32
    }
}

const W: f32 = 400.0;
const H: f32 = 200.0;

fn cover(id: &str, cat: &str) -> String {
    let mut r = Rng::new(id);
    let c = format!("var(--c-{cat})");
    let mut s = String::new();
    match cat {
        "rt" => { // grille en perspective, étoiles, astre
            for i in 0..=12 { let x = i as f32 / 12.0 * W;
                let _ = write!(s, r#"<line x1="{}" y1="70" x2="{:.1}" y2="{H}" stroke="{c}" stroke-opacity=".45"/>"#, W / 2.0, x * 2.2 - W * 0.6); }
            for j in 0..7 { let y = 70.0 + (j as f32 / 6.0).powf(1.8) * 130.0;
                let _ = write!(s, r#"<line x1="0" y1="{y:.1}" x2="{W}" y2="{y:.1}" stroke="{c}" stroke-opacity="{:.2}"/>"#, 0.15 + j as f32 * 0.06); }
            for _ in 0..26 { let _ = write!(s, r##"<circle cx="{:.1}" cy="{:.1}" r="{:.2}" fill="#fff" fill-opacity="{:.2}"/>"##, r.next() * W, r.next() * 70.0, r.next() * 2.0 + 0.6, r.next() * 0.7 + 0.2); }
            let _ = write!(s, r#"<circle cx="{:.1}" cy="62" r="{:.1}" fill="{c}" fill-opacity=".85"/>"#, W * (0.25 + r.next() * 0.5), 18.0 + r.next() * 14.0);
        }
        "gfx" => { // anneaux concentriques et poussière
            let (cx, cy) = (W * (0.3 + r.next() * 0.4), H * (0.35 + r.next() * 0.3));
            for i in 1..11 { let dash = if r.next() > 0.5 { format!("{:.1} {:.1}", r.next() * 30.0 + 4.0, r.next() * 12.0 + 3.0) } else { "none".into() };
                let _ = write!(s, r#"<circle cx="{cx:.1}" cy="{cy:.1}" r="{:.1}" fill="none" stroke="{c}" stroke-width="{:.2}" stroke-opacity="{:.2}" stroke-dasharray="{dash}"/>"#, i as f32 * 15.0 + r.next() * 6.0, r.next() * 2.4 + 0.6, 1.0 - i as f32 * 0.08); }
            for _ in 0..40 { let (a, d) = (r.next() * 6.283, 30.0 + r.next() * 160.0);
                let _ = write!(s, r##"<circle cx="{:.1}" cy="{:.1}" r="{:.2}" fill="#fff" fill-opacity="{:.2}"/>"##, cx + a.cos() * d, cy + a.sin() * d * 0.6, r.next() * 1.8 + 0.4, r.next() * 0.6 + 0.2); }
        }
        "dev" => { // lignes de code indentées
            let mut y = 26.0;
            while y < H - 14.0 { let mut x = 24.0 + (r.next() * 4.0).floor() * 18.0; let n = 1 + (r.next() * 4.0) as i32;
                for i in 0..n { if x >= W - 30.0 { break; } let w = 20.0 + r.next() * 90.0; let lead = i == 0 && r.next() > 0.4;
                    let _ = write!(s, r##"<rect x="{x:.1}" y="{y:.1}" width="{w:.1}" height="9" rx="4.5" fill="{}" fill-opacity="{:.2}"/>"##, if lead { c.as_str() } else { "#fff" }, if i == 0 { 0.9 } else { 0.22 + r.next() * 0.25 });
                    x += w + 10.0; }
                y += 19.0; }
        }
        _ => { // réseau de nœuds
            let pts: Vec<(f32, f32)> = (0..16).map(|_| (20.0 + r.next() * (W - 40.0), 20.0 + r.next() * (H - 40.0))).collect();
            for (i, a) in pts.iter().enumerate() { for b in &pts[i + 1..] { let d = ((a.0 - b.0).powi(2) + (a.1 - b.1).powi(2)).sqrt();
                if d < 120.0 { let _ = write!(s, r#"<line x1="{:.1}" y1="{:.1}" x2="{:.1}" y2="{:.1}" stroke="{c}" stroke-opacity="{:.2}"/>"#, a.0, a.1, b.0, b.1, 1.0 - d / 120.0); } } }
            for (x, y) in &pts { let _ = write!(s, r##"<circle cx="{x:.1}" cy="{y:.1}" r="{:.1}" fill="{c}"/><circle cx="{x:.1}" cy="{y:.1}" r="1.4" fill="#fff"/>"##, 3.0 + r.next() * 4.0); }
        }
    }
    format!(r##"<svg viewBox="0 0 {W} {H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="{W}" height="{H}" fill="color-mix(in srgb, {c} 14%, #061a18)"/>{s}</svg>"##)
}

fn json_escape(s: &str) -> String { s.replace('\\', "\\\\").replace('"', "\\\"") }

fn main() {
    let mut input = String::new();
    io::stdin().read_to_string(&mut input).expect("stdin");
    let items: Vec<String> = input.lines().filter_map(|l| { let mut p = l.split('\t');
        Some(format!("\"{}\":\"{}\"", json_escape(p.next()?), json_escape(&cover(l.split('\t').next()?, p.next()?)))) }).collect();
    println!("{{{}}}", items.join(","));
}
