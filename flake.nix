# @file flake.nix
#
# @version 1.0.0
# @author BleckWolf25
# @license MIT
#
# @summary Reproducible development environment for the Bleck's Cave Minecraft wiki.
#
# @description
# Pins the Node.js and pnpm toolchain used by CI so that `git clone && nix
# develop` produces the same environment on every machine, including NixOS.
# Enter with `nix develop` or automatically through direnv (`use flake` in
# .envrc).
#
# @since 15/12/2026
# @updated 15/12/2026

# ---------- ARGUMENTS
{
  description = "Bleck's Cave Minecraft wiki development environment";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { self, nixpkgs }:
    # ---------- LET BINDINGS
    let
      system = "x86_64-linux";
      pkgs = nixpkgs.legacyPackages.${system};
    in
    {
      # ---------- CONFIG
      # Node.js 24 matches the `engines` field in package.json and the CI
      # workflow; pnpm matches the `>=9.0.0` engine requirement.
      devShells.${system}.default = pkgs.mkShell {
        packages = with pkgs; [
          nodejs_24
          pnpm_11
          git
        ];
        shellHook = ''
          echo "Bleck's Cave wiki dev shell — $(node --version) / pnpm $(pnpm --version)"
        '';
      };

      formatter.${system} = pkgs.nixfmt-tree;
    };
}
