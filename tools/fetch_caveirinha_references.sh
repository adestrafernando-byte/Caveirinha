#!/usr/bin/env bash
# Baixa referências em diretório externo ao checkout, não integra dependências.
set -u
dest="${1:-../caveirinha-references}"
mkdir -p "$dest" || exit 1
manifest="$dest/manifest.tsv"
printf 'repo\tcommit\tstatus\n' > "$manifest"
failed=0
while IFS= read -r repo; do
  dir="$dest/${repo//\//__}"
  if [ -d "$dir/.git" ]; then
    status=existing
    if [ "$(git -C "$dir" remote get-url origin 2>/dev/null)" != "https://github.com/$repo.git" ]; then
      printf '%s\t-\tremote_mismatch\n' "$repo" >> "$manifest"; failed=1; continue
    fi
  elif git clone --depth 1 "https://github.com/$repo.git" "$dir"; then
    status=cloned
  else
    printf '%s\t-\tfailed\n' "$repo" >> "$manifest"; failed=1; continue
  fi
  sha="$(git -C "$dir" rev-parse HEAD)" || { failed=1; continue; }
  printf '%s\t%s\t%s\n' "$repo" "$sha" "$status" >> "$manifest"
done <<'REPOS'
SummerEngine/template-2d-platformer
CodingQuests/godot-hitbox-hurtbox
CodingQuests/godot-platformer-controller
gdquest-demos/godot-4-hitbox-hurtbox
godotengine/godot-demo-projects
ramokz/phantom-camera
nathanhoad/godot_dialogue_manager
bitwes/Gut
deepnight/ldtk
Orama-Interactive/Pixelorama
gdquest-demos/godot-platformer-2d
phaserjs/template-vite-ts
sayuolab/2d-platformer-controller
gdquest-demos/godot-4-leveling-system
REPOS
echo "Inventário: $manifest"
exit "$failed"
