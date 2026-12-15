// Projets liés, compilé en WebAssembly depuis du C++ sans bibliothèque standard.
// Chaque projet = un masque de bits de ses technos (64 max) + sa catégorie.
// Score = 2 × technos communes (popcount) + 1 si même catégorie.
using u64 = unsigned long long;

template <int N> struct Graph {
  u64 mask[N];
  int cat[N];
  int n = 0;
  constexpr int score(int a, int b) const {
    return 2 * __builtin_popcountll(mask[a] & mask[b]) + (cat[a] == cat[b] ? 1 : 0);
  }
};

static Graph<128> g;

extern "C" {
// sans bibliothèque standard, le compilateur peut tout de même appeler memcpy : on le fournit
void *memcpy(void *d, const void *s, unsigned long n) { auto *a = (unsigned char *)d; auto *b = (const unsigned char *)s; while (n--) *a++ = *b++; return d; }
u64 *masks() { return g.mask; }
int *cats() { return g.cat; }
void set_count(int n) { g.n = n < 128 ? n : 128; }

// Écrit dans out les indices des k projets les plus proches de i (score >= 2), renvoie leur nombre.
int related(int i, int k, int *out) {
  int best[8], bs[8], m = 0;
  if (k > 8) k = 8;
  for (int j = 0; j < g.n; j++) {
    if (j == i) continue;
    int s = g.score(i, j);
    if (s < 2) continue;
    int p = m < k ? m++ : k;                // insertion triée, on garde les k meilleurs
    while (p > 0 && bs[p - 1] < s) { if (p < k) { best[p] = best[p - 1]; bs[p] = bs[p - 1]; } p--; }
    if (p < k) { best[p] = j; bs[p] = s; }
  }
  for (int r = 0; r < m; r++) out[r] = best[r];
  return m;
}
}
