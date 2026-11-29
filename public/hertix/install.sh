#!/usr/bin/env bash
# Hertix Terminal TUI one-line installer
#   curl -fsSL https://ravindran-dev.github.io/hertix/install.sh | bash
set -euo pipefail

DEST="${HERTIX_HOME:-$HOME/.local/share/hertix-tui}"
BIN="$HOME/.local/bin"
ARCHIVE_URL="https://github.com/ravindran-dev/Hertix/archive/refs/heads/main.tar.gz"

say()  { printf '\033[1;35m♫\033[0m %s\n' "$*"; }
warn() { printf '\033[33m!\033[0m %s\n' "$*" >&2; }

need() { command -v "$1" >/dev/null 2>&1; }

say "Installing Hertix Terminal TUI to $DEST"

missing=()
for cmd in python3 mpv yt-dlp ffmpeg; do
  need "$cmd" || missing+=("$cmd")
done

if ((${#missing[@]} > 0)); then
  say "Installing missing dependencies: ${missing[*]}"
  if need pacman; then
    pkgs=(); for m in "${missing[@]}"; do [[ $m == python3 ]] && pkgs+=(python) || pkgs+=("$m"); done
    sudo pacman -S --needed --noconfirm "${pkgs[@]}" || warn "Install manually: sudo pacman -S --needed ${pkgs[*]}"
  elif need apt-get; then
    sudo apt-get update && sudo apt-get install -y "${missing[@]}" || warn "Install manually: sudo apt-get install ${missing[*]}"
  elif need dnf; then
    sudo dnf install -y "${missing[@]}" || warn "Install manually: sudo dnf install ${missing[*]}"
  elif need brew; then
    brew install "${missing[@]}" || warn "Install manually: brew install ${missing[*]}"
  else
    warn "Please install: ${missing[*]}"
  fi
fi

mkdir -p "$DEST" "$BIN"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

say "Downloading Hertix TUI..."
curl -fsSL "$ARCHIVE_URL" | tar -xz --strip-components=1 -C "$tmp" Hertix-main/hertix-tui.py Hertix-main/hertix_tui

rm -rf "$DEST/hertix_tui"
cp "$tmp/hertix-tui.py" "$DEST/hertix-tui.py"
cp -r "$tmp/hertix_tui" "$DEST/hertix_tui"
chmod 755 "$DEST/hertix-tui.py"

cat > "$BIN/hertix" <<'WRAPPER'
#!/bin/sh
exec python3 "$HOME/.local/share/hertix-tui/hertix-tui.py" "$@"
WRAPPER
chmod 755 "$BIN/hertix"

# Ensure ~/.local/bin is in PATH for both Bash and Zsh
PATH_LINE='export PATH="$HOME/.local/bin:$PATH"'
for rc in "$HOME/.bashrc" "$HOME/.zshrc"; do
  if [[ -f "$rc" ]] || [[ "$rc" == "$HOME/.bashrc" ]] || [[ "${SHELL##*/}" == "zsh" && "$rc" == "$HOME/.zshrc" ]]; then
    touch "$rc"
    if ! grep -qF '.local/bin' "$rc"; then
      printf '\n# Added by Hertix installer\n%s\n' "$PATH_LINE" >> "$rc"
      say "Added ~/.local/bin to PATH in $rc"
    fi
  fi
done

say "Installed! Run 'hertix' in Bash or Zsh (if not found yet, run: export PATH=\"\$HOME/.local/bin:\$PATH\")."
