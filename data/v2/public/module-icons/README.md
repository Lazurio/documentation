# Lazurio icons

The seven original 96px PNGs here are byte-for-byte copies of the
[LazurioPlatform artwork at revision 3cc3696](https://github.com/Lazurio/LazurioPlatform/tree/3cc3696100bd59e6cc3ba701e4114d8153262d76/src/shell/vendor/stones).
The documentation uses them as decoration. Keep the originals unchanged.

## Transparent documentation variants

`transparent/` contains background-only derivatives requested for the public
documentation. The original PNGs above remain unchanged. Run
`python tools/brand/transparent-module-icons.py` from the repository (requires
Pillow) to reproduce them. The script removes only the edge-connected canvas,
preserves white details inside the drawings, and writes source/output digests
to `transparent/provenance.json`. Do not substitute these derivatives into the
original Lazurio asset set.
