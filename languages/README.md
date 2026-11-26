# B5Tools translations

`b5-persona.pot` is the source catalog for plugin translators. English is the
source language, so an English PO/MO pair is not needed. Create PO/MO files only
for a locale that has actually been translated and reviewed; an untranslated
catalog would make a locale appear supported when it is not.

1. Run `node tools/make-pot.mjs` after changing translatable copy.
2. Update Arabic source entries in `languages/source/ar*.json`.
3. Run `node tools/compile-catalogs.mjs`. It checks completeness, six Arabic
   plural forms, and placeholders, then writes PO/MO, WordPress script JSON,
   and the isolated visitor dictionary. Other translators may also use standard
   gettext and `wp i18n make-json languages --no-purge`.
4. Test the locale in both the WordPress admin and the public assessment. The
   packaging script includes PO, MO, and JSON catalogs found in this directory.

WordPress.org can generate language packs from the translatable source strings
after directory publication. The manually distributed ZIP needs bundled
catalogs for any locale we choose to ship ourselves.

The bundled Arabic fallback is registered on `init`. WordPress.org language
packs take precedence when available; the fallback keeps direct ZIP installs
translated while directory translations are being approved.

The local shared baseline supports English and Modern Standard Arabic in the
engine, API presentation, type guides, and plugin interface. New embeds follow
the site's language; `locale="en"` and `locale="ar"` override it. Regional Arabic
locale names normalize to `ar`. Owner interface language remains independent.
Backend and plugin releases must be coordinated when these local changes ship.

The Free catalog owns shared copy. Pro keeps only its additional source phrases;
compilation reuses shared phrases from Free and emits a self-contained Pro MO and
script catalogs. Run the Free tools with `../b5tools-wp-pro b5tools-wp-pro` to
extract/compile that package. This avoids maintaining common Arabic copy twice.

PDF rendering and its export fixtures now live in Pro. English exports retain
the vector renderer; Unicode exports lazily load Pro's bundled jsPDF and embedded
Noto Kufi Arabic. No result is sent to an export service. Font licenses and
dependency source are included in that package.
