;; Graine quotidienne du shader, écrite à la main en assembleur WebAssembly (texte).
;; Entrée : un numéro de jour (jours depuis 1970). Sortie : un décalage 0..100 pour le bruit,
;; si bien que le motif du fond change chaque jour mais reste le même toute la journée.
(module
  (func $mix (param $x i32) (result i32)      ;; brassage de bits (variante de murmur3 fmix32)
    local.get $x
    local.get $x  i32.const 16  i32.shr_u  i32.xor
    i32.const 0x85ebca6b  i32.mul
    local.tee $x
    local.get $x  i32.const 13  i32.shr_u  i32.xor
    i32.const 0xc2b2ae35  i32.mul
    local.tee $x
    local.get $x  i32.const 16  i32.shr_u  i32.xor)
  (func (export "seed") (param $day i32) (result f32)
    local.get $day
    i32.const 0x9e3779b9  i32.add              ;; constante du nombre d'or
    call $mix
    i32.const 10000  i32.rem_u                 ;; 0..9999
    f32.convert_i32_u
    f32.const 100  f32.div))                   ;; 0..99.99
