# IF-CPS-001 / IF-CAV-001 — Local installation and recovery procedure

**Status:** engineerable package, NOT installed or executed on the Founder's Windows/Hyper-V host. Do not publish ports or modify the virtual machines.

## Evidence-first preflight (read-only)

Use existing local PowerShell to inspect capacity, disk health, VM impact and any LocalWP/WordPress/Nexter installation:

```powershell
powershell -NoProfile -File .\scripts\read-only-host-inventory.ps1
```

Do not share unredacted device serial numbers or private account data. Validate the 2 TB SSD's *actual* drive letter, filesystem, disk health, remaining space and utilization before selecting a vault. Do not assume any letter or prior measurement remains current.

## 500 GB logical vault — safe, not preallocation

Use a healthy NTFS **non-system** data volume, satisfying current usage + 500 decimal GB ≤ 50% total volume size and ≥15 GiB remaining free after the *planned* budget. The tool refuses the operating-system drive and refuses existing directories to avoid overwrites. Create a manifest and the 16 institutional categories, not a 500 GB filler file.

```powershell
powershell -NoProfile -File .\scripts\Initialize-IFCAV.ps1 -VaultRoot 'D:\ifreedmen-creative-vault'
# Inspect the dry-run report and exact path before applying:
powershell -NoProfile -File .\scripts\Initialize-IFCAV.ps1 -VaultRoot 'D:\ifreedmen-creative-vault' -Apply
```

The D: path is **illustrative only**; choose the verified data-drive letter. This script does not enforce a filesystem quota. A logical budget does not make a backup. IF-EBD recovery proof requires an independent copy, a reopen test, and a retained receipt before any deletion. **No automatic cleanup is enabled.**

## Immediate localhost preview with already-installed Node.js

Extract this internal source bundle to a private directory **outside any publicly served web root**. Then:

```powershell
cd path\to\ifreedmen_cps_v02
node .\host\server.cjs
```

Open `http://127.0.0.1:8765` on the same Windows machine. The source server binds to `127.0.0.1`, serves only `public/`, rejects private investment files, and prohibits path traversal. It requires no WP installation, additional paid services, or external APIs.

## WordPress + Nexter integration when existing software verified

1. Check for an existing WordPress development site first; reuse an appropriately isolated development environment rather than installing duplicates.
2. If missing, obtain a local installation from an official source after license/system checks. LocalWP explicitly supports Windows 10 64-bit; official guidance: https://localwp.com/help-docs/getting-started/installing-local/ . Do not connect to a public host during development.
3. Install the **Nexter Theme** in WordPress from the WordPress repository: https://wordpress.org/themes/nexter/ . Third-party Pro offerings and license terms require separate validation. This package does not redistribute Nexter itself.
4. Upload `ifreedmen_wordpress_nexter_bridge_v02.zip` under WordPress Admin → Plugins → Add New → Upload Plugin. Activate in the isolated local WordPress instance only.
5. Create a new *draft* page using `[ifreedmen_creative height="980"]`. Use `[ifreedmen_product_concept brand="02-boltbolt-tech"]` to embed an individual original synthetic concept.
6. Verify iframe sandboxing, downloads, reduced-motion accessibility, permalink routing, theme CSS isolation, media rights and backups locally. The plugin is review-stage and **not confirmed exercised on a real WordPress instance**.

**Never** expose the Windows engineering host or self-hosted worker runners by direct port forwarding. A public service requires its own networking, TLS, authentication, backups, monitoring, content security and release approval.

## Official branding and IP

The existing `ifreedmen/iFreedman-com` repository README mandates the official file `iFreedmen-logo-official.png`. The generated typographic logo is only a visual study. Import the binary from the existing authorized repository and verify its license before replacing the placeholder in this package. Preserve source and original dates; don't claim registered trademarks from a ™ display.

## Rollback

- Preview server: Ctrl+C. No persistent service or firewall rule created.
- WordPress companion: deactivate/remove review plugin on the *local development site* after exporting any work.
- Vault: **do not automatically delete** any stored originals. If only an empty test vault was created, inventory before considering removal. Keep all evidence/backup paths.
- GitHub: review in draft PR #32; no main merge or production deployment has occurred.

## Verification receipts required before production

Host disk scan and before/after bytes, exact plugin hashes, WordPress and Nexter versions, import checklist, accessibility QA, backup and independent recovery, rights/ownership gates, current connection permissions, no-orphan graph and independent reviewer signoff.

The downloadable internal package uses `scripts/server.cjs` and `public/`; this GitHub review source tree uses `host/server.cjs` and `web/`. Both variants are loopback-only and intentionally do not expose the private investor room.
