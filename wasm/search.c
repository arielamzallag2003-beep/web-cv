/* Classement de la recherche (Ctrl K et terminal), compilé en WebAssembly.
   Score « fuzzy » : les lettres de la requête doivent apparaître dans l'ordre ;
   bonus pour un début de mot, pour des lettres consécutives et pour un préfixe. */
#define QMAX 64
#define TMAX 4096
unsigned char query[QMAX];
unsigned char text[TMAX];
unsigned char *query_ptr(void) { return query; }
unsigned char *text_ptr(void) { return text; }

static int is_sep(unsigned char c) { return c == ' ' || c == '-' || c == '.' || c == '/' || c == '(' || c == ','; }

int score(int qlen, int tlen) {
  if (qlen <= 0) return 1;
  if (qlen > QMAX) qlen = QMAX;
  if (tlen > TMAX) tlen = TMAX;
  int s = 0, qi = 0, run = 0, first = -1;
  for (int ti = 0; ti < tlen && qi < qlen; ti++) {
    if (text[ti] != query[qi]) { run = 0; continue; }
    if (first < 0) first = ti;
    s += 10;
    if (ti == 0 || is_sep(text[ti - 1])) s += 15;  /* début de mot */
    if (run) s += 12 + run * 2;                     /* lettres consécutives */
    run++; qi++;
  }
  if (qi < qlen) return 0;                          /* toutes les lettres doivent être trouvées */
  if (first == 0) s += 30;                          /* préfixe du titre */
  s -= first;                                       /* plus c'est tôt, mieux c'est */
  return s > 1 ? s : 1;
}
