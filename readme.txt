=== B5 Persona - Personality Assessments ===
Contributors: b5tools
Tags: assessment, personality, big five
Requires at least: 6.2
Tested up to: 7.1
Requires PHP: 7.4
Stable tag: 0.5.18
License: GPL-2.0-or-later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Add Big Five personality assessments and illustrated results to your WordPress site.

== Description ==

Help visitors discover their personality type on your own WordPress site.
B5 Persona adds a short Big Five-based assessment, with 20 questions and an
illustrated result at the end.

Use it to start coaching conversations, add a self-reflection activity to a
course, or offer an interactive resource for your community. Visitors can also
explore eight illustrated type guides to learn more about different tendencies
and strengths.

= What you get for free =

* A 20-question assessment with clear, step-by-step navigation.
* Illustrated personality type results and eight guides you can publish on your site.
* English and Arabic, including right-to-left layouts.
* Mobile-friendly layouts with light and dark appearance options.
* Optional result sharing and downloadable result images.
* Progress and the latest result remembered in the same browser when browser storage is enabled.
* Counts of assessment views, starts and completions in your WordPress dashboard.

= Publish your first assessment =

Install B5 Persona, connect your free B5Tools account, then add the B5Tools
Assessment block or [b5tools_assessment] shortcode to a page. You can also choose
a page for the personality type library.

The free B5Tools plan includes 100 assessments each month for one connected
site. B5Tools supplies the questions and scores the answers through its hosted
service, so a B5Tools account and an internet connection are required.

= When you need more =

B5Tools Pro adds branded PDF reports, email follow-ups, saved member result
history, CRM connections, WooCommerce recommendations and more detailed
analytics. These features require the separate Pro add-on and a hosted Pro plan.

== External services ==

B5 Persona depends on the hosted B5Tools service at https://b5tools.ly. A B5Tools
account and an outbound HTTPS connection are required to connect a site, load
assessment content, score completed assessments, check plan features, and send
service diagnostics.

When an administrator connects the plugin, it sends site and account metadata
needed to create and verify the connection, including the site URL or domain,
plugin version, and connection credentials. When a visitor takes an
assessment, the plugin sends the assessment answers to B5Tools for scoring.
Raw answers are not saved in the B5Tools application database by default.
B5Tools may retain operational metadata such as request time, credential
prefix, environment, normalized site or domain, quota use, event type, and
error or diagnostic details. Metadata telemetry does not include raw answers,
visitor names, email addresses, or full trait vectors.

Optional lead capture, result email, CRM, automation, webhook, analytics, and
saved-result features are controlled by the WordPress site operator. Their
data is stored or sent through WordPress and the services the operator chooses,
as described in the plugin settings and the operator's own privacy notice.

The hosted service is operated by GLORIAPR LTD.

Service: https://b5tools.ly
Terms: https://b5tools.ly/legal/terms
Privacy: https://b5tools.ly/legal/privacy
Subprocessors: https://b5tools.ly/legal/subprocessors
Contact: hello@b5tools.ly

== Frequently Asked Questions ==

= Will visitors see B5Tools credits or external profile links? =

You choose. B5Tools credits and profile links are off by default. Enable them
under B5 Persona > Data & Privacy if you want to display them.

= What happens to my settings and saved data if I uninstall the plugin? =

Uninstalling B5 Persona or B5Tools Pro keeps shared settings and records in
WordPress. Uninstalling a package does not erase that data.

== Installation ==

1. Upload and activate the plugin.
2. Go to the B5 Persona admin menu.
3. Confirm the detected WordPress domain and connect the site to B5Tools.
4. Add [b5tools_assessment] to a page.

For an existing b5tools-wp beta installation, deactivate Pro and the old Free
plugin first. Install and activate B5 Persona, then update Pro to 1.0.6 or later
and activate it. Existing settings, shortcodes and saved records are retained.
Remove the inactive old Free copy after checking the new installation.

== Screenshots ==

1. English personality assessment with 20 questions and step-by-step navigation.
2. Arabic assessment with right-to-left layout and dark appearance.
3. Illustrated personality type guides visitors can explore on your site.
4. An illustrated personality result. Optional sharing and visitor credits are enabled in this example.

== Changelog ==

= 0.5.18 =
* Enqueue the admin menu icon CSS through the WordPress styles API.
* Place the plugin menu after the core WordPress admin items and preserve menu separators.
* Remove the inaccessible repository link; readable runtime source remains in the ZIP.
* Use the directory translation domain in the block editor and retain the bundled Arabic fallback.

= 0.5.17 =
* Use the B5 Persona name and b5-persona directory identity for WordPress.org.
* Retain existing B5Tools shortcodes, connection settings and saved data.
* Match the directory text domain and retain Arabic translations.
* Coordinate the new dependency with the private B5Tools Pro 1.0.6 add-on.

= 0.5.16 =
* Require owner opt-in before displaying B5Tools credits and external profile links to visitors.
* Escape bundled SVG output with a restricted allowlist and use prepared database identifiers.
* Improve translation extraction, directory metadata and bundled resource licensing.
* Require WordPress 6.2 for prepared SQL identifier support; verify compatibility with WordPress 7.1.

= 0.5.15 =
* Show installed Pro status and subscription management instead of the promotional demo when B5Tools Pro is active.
* Identify the installed Pro version in the header and retain both package versions in the footer and diagnostics.
* Explain the separate live and development allowances; keep upgrade previews out of installed Pro recovery screens.
* Keep native checkboxes hidden inside styled toggles, including disabled WooCommerce controls, while retaining keyboard focus.

= 0.5.14 =
* Return safe English and Arabic visitor messages for backend outages and unexpected responses; keep raw diagnostics in the admin connection screen.
* Add assessment retry and expired-page recovery; keep answers available after a failed result request.

= 0.5.13 =
* Identify the assessment plugins as B5Tools Free and B5Tools Pro in installation labels.

= 0.5.12 =
* Refresh cached guides for the approved Arabic and English sentence-clarity revision.

= 0.5.11 =
* Label site recovery as reconnecting and keep connection management within its collapsed settings panel.

= 0.5.10 =
* Use revised English and Arabic type-guide headings and shared copy.
* Refresh cached type guides after a plugin update, keeping offline fallback available.

= 0.5.9 =
* Restore space above the type library divider across host themes.
* Rewrite the Arabic library note in natural, concise Arabic.

= 0.5.8 =
* Add eight original SVG personality characters to type guides and shared Free/Pro results.
* Use responsive portrait panels and side-by-side type headers.
* Export avatar-led 1080 × 1350 result posters for image downloads and supported native sharing.

= 0.5.7 =
* Use general personality wording in English and Arabic, including cached default result links.
* Broaden type guide headings for personal reflection, relationships and work.

= 0.5.6 =
* Keep type-guide numbering close to its content in narrow WordPress theme columns.
* Adapt strength columns to the actual content width across Free and Pro.

= 0.5.5 =
* Fix shared assessment and result typography, spacing and readable surfaces across WordPress themes.
* Protect assessment controls from classic theme overrides and preserve usable touch targets.
* Refresh Clean layout previews from the shared runtime.

= 0.5.4 =
* Direct paid accounts to their private Pro download without another purchase prompt.
* Bound cached Pro access by verification age and known subscription expiry.
* Correct RTL progress alignment and show complete question previews.
* Keep Arabic headings and dialogs in the bundled font across Free and Pro.

= 0.5.3 =
Clarify Pro benefits and selected appearance, show actual Clean layout previews in a same-page viewer, and use compact WordPress notices.

= 0.5.2 =
Make connection failures readable with a real retry action and expandable diagnostics. Replace fixed Free layout pickers with an assessment preview, clarify privacy preferences and data handling, and shorten the upgrade tab to Pro. Shared settings remain compatible with the Pro add-on.

= 0.5.1 =
* Replace the Pro feature inventory with layered product previews and visual feature sections.
* Add contextual upgrade specimens, a distinct Pro entry and same-page expanded previews.
* Include localized English/Arabic copy, responsive previews and light/dark preview controls.
* Keep connection, scoring, settings and Free/Pro feature ownership unchanged.

= 0.5.0 =
* Split paid workflows into the dependent B5Tools Pro add-on.
* Keep English/Arabic, RTL/mobile, light/dark, sharing and browser recovery in Free.
* Add basic local counts and the reviewed same-page Pro feature gallery.
* Preserve settings and stored records across upgrade, downgrade and add-on removal.
* Keep data on uninstall; private Pro delivery and directory publication remain pending.

= 0.4.45 =
* Add bundled Arabic owner and visitor translations with independent embed languages.
* Support Arabic assessments, type guides, result emails, share cards, and locally generated PDF reports.
* Correct RTL slider controls, mobile navigation labels, and Arabic PDF letter shaping and spacing.
* Preserve custom owner copy and existing scoring identifiers across languages.

= 0.4.44 =
* Keep personality type library icons identical to the established result-card icon set.

= 0.4.43 =
* Automatically display the personality type library on the selected WordPress page, while keeping the block and shortcode available for custom placement.
* Fix the personality guide visibility control and the type-library page selector in Display settings.

= 0.4.42 =
* Add a theme-aware Personality Types block and shortcode so site owners can publish all eight guides on their own WordPress site.
* Add an optional result link that opens the matching guide on the selected WordPress library page, with B5Tools.ly as a fallback.

= 0.4.41 =
* Add owner-controlled, browser-only result sharing with native share, copy fallback, and downloadable social cards.
* Show when an anonymous result is recoverable on the current device.
* Move the B5Tools WordPress admin menu near the top for easier access.

= 0.4.40 =
* Make public assessment, result, history, lead capture, block editor, admin interactions, and PDF interface copy translation-ready.
* Load WordPress PHP and JavaScript translation catalogs from the plugin languages directory.
* Improve RTL layout, live status announcements, accessible form errors, and keyboard operation of the product picker.

= 0.4.39 =
* Keep logged-in users' locally saved result history available when a site credential is replaced or reconnected.

= 0.4.38 =
* Remove obsolete legacy-credential handling now that every live connection is site-scoped.

= 0.4.37 =
* Kept development-site notices within the B5Tools embed so they align and stack correctly across themes.

= 0.4.36 =

* Replace the browser disconnect prompt with an accessible B5Tools confirmation dialog.
* Keep administrator setup diagnostics off public assessment and saved-result pages.

= 0.4.35 =

* Ask for confirmation before disconnecting a WordPress site.
* Mark assessment and saved-result output that uses a development credential.

= 0.4.34 =

* Explain connected-site limit, revoked credential, quota, domain, and billing connection errors clearly.

= 0.4.33 =

* Align paged progress nodes with their question boundaries and add a final completion endpoint.

= 0.4.32 =

* Advance paged assessment progress after each answered question instead of only after page navigation.

= 0.4.31 =

* Keep the assessment progress area transparent and borderless across WordPress themes.

= 0.4.30 =
* Move the assessment heading outside the question card and add clearer spacing before the first question.
* Add animated paged steps and a continuous slider progress rail while preserving reduced-motion and WordPress theme styling.

= 0.4.29 =
* Refine assessment progress for paged and slider modes with clearer navigation labels, page boundaries, and an endpoint marker.
* Follow plugin or WordPress theme color tokens across light and dark appearances, and hide the redundant scheme choice when WordPress controls the palette.

= 0.4.28 =
* Enforce conversion, lead capture, PDF, analytics, and saved-result entitlements independently.
* Keep disabled feature settings stored without exposing their frontend output or automation events.

= 0.4.27 =
* Treat account suspension separately from connection and credential failures.
* Keep suspension details private from public assessment visitors.

= 0.4.26 =
* Distinguish development aliases from live sites and show their separate assessment allowance.

= 0.4.25 =
* Verify staging aliases and moved domains through secure reconnect.
* Revoke the current site credential when disconnecting WordPress.

= 0.4.24 =
* Show connected-site quota usage and link directly to site management.

= 0.4.23 =
Distinguish verified site-scoped connections from valid legacy keys and failed verification, keeping the header, account card, notice, and connection controls consistent.

= 0.4.22 =
Verify credentials when the Connect tab opens, clear definitively revoked keys and stale account data, and preserve settings during temporary verification failures.

= 0.4.21 =
Simplify the connected site page around the primary assessment shortcode, with secondary shortcodes, credential controls, and technical details moved into disclosures.

= 0.4.20 =
Simplify the disconnected Connect page around one site connection action and move manual API key entry behind an explicit developer constant.

= 0.4.19 =
Polish first-run onboarding with a focused connection path, clearer trust details, and responsive keyboard-accessible controls.

= 0.4.18 =
Refine the first-run onboarding screen with clearer domain confirmation and a focused post-connect checklist.

= 0.4.17 =
Add a first-run setup wizard that detects the WordPress host and starts secure B5Tools connect without manual API key copying.

= 0.4.16 =
Clarify the connected site credential state and make replacement/rotation a quieter secondary action.

= 0.4.15 =
Add secure B5Tools account connect flow with a site-scoped credential and manual API key fallback.

= 0.4.1 =
Align dropdown custom-field options with the main field columns while keeping Required and Remove in place.

= 0.4.0 =
Polish Lead capture custom field layout, including compact dropdown options and non-stretched remove controls.

= 0.3.100 =
Fix hidden custom lead field rows so Add field and Remove reveal/hide rows correctly.

= 0.3.99 =
Fix a Lead capture custom-fields admin render fatal so later CRM/automation cards render again.

= 0.3.98 =
Fix custom lead field row adding and keep CRM/automation cards visible in Automate.

= 0.3.97 =
Add optional custom fields to anonymous lead capture, with local storage, webhook context, and readable CSV export columns.

= 0.3.96 =
Add registered-user saved result page selection and optional WooCommerce My Account result link.

= 0.3.95 =
Package the release for the active b5tools-wp plugin folder used by existing beta installs.

= 0.3.94 =
Save logged-in completions directly to result history and make saved-result lookup resilient to shortcode instance mismatch.

= 0.3.93 =
Show the saved-result shortcode in the admin Connect card and soften the visitor-facing disabled state.

= 0.3.92 =
Add [b5tools_saved_result] so logged-in users can view their latest saved result on a dedicated WordPress page.

= 0.3.91 =
Render result email trait spectrums with Gmail-safe table cells instead of positioned elements that webmail clients can strip.

= 0.3.90 =
Update result email trait spectrum visuals to use a center marker, center-to-score fill, and knob position instead of misleading progress bars.

= 0.3.89 =
Polish result emails with a richer self-contained layout, public full-result details, secondary result, trait mini-bars, and the owner CTA exactly as configured.

= 0.3.88 =
Clarify that lead capture mode applies to anonymous visitors and simplify the result email footer copy.

= 0.3.87 =
Clarify WordPress mail setup failures for result-email tests on VPS and container installs that do not have SMTP or local mail transport configured.

= 0.3.86 =
Add anonymous before-result lead capture, optional visitor result emails through WordPress mail, a test email control, and web result cleanup for the type strip and trait spectrum fill.

= 0.3.85 =
Repackage the WordPress theme button styling refinement with a new visible upgrade version for testing.

= 0.3.84 =
Refine WordPress theme style mode so frontend action buttons use the active theme's computed button colors, text color, radius, padding, and font treatment where available.

= 0.3.83 =
Add a free Display setting for frontend style source. Existing embeds keep the B5Tools palette by default; WordPress theme mode borrows theme colors where available while preserving B5Tools layout and behavior.

= 0.3.82 =
Center Fine frame corner caps over the thin border line and replace the Clean white top rule with a vertical ribbon treatment.

= 0.3.81 =
Keep Automate cards collapsed by default, including configured CRM integrations, while preserving the latest visitor labels and Fine frame PDF border refinements.

= 0.3.80 =
Track assessment attempts separately from visitors and calculate Drop-off by step from unique attempts so resets, retakes, and repeated step events are handled accurately.

= 0.3.79 =
Replace the tall Drop-off by step default view with a compact retention summary, segmented step strip, and collapsed step detail.

= 0.3.78 =
Make Conversion clicks easier to read by grouping each row count with its label above the bar.

= 0.3.77 =
Show clicked WooCommerce products by product name in Insights and add a selected-range CSV export for latest completions.

= 0.3.76 =
Restore the shorter Default link target toggle sizing while fixing the active segment bottom gap.

= 0.3.75 =
Fix the Default link target toggle: remove the fixed-height override on the grey container so the active segment centers and fills flush (no bottom gap). The segmented control now sizes from the segment out, matching the other toggles. Shorten Insights range labels by removing the redundant "Last" prefix.

= 0.3.74 =
Remove the outer Insights range card styling and make the default product target active segment fill the taller toggle height.

= 0.3.73 =
Fix default product target active segment height, keep configured Result CTA rows collapsed by default, and replace the Insights range dropdown with a compact segmented control.

= 0.3.72 =
Make the default WooCommerce link target use the same segmented toggle as per-result overrides, with only a taller default-card size, and remove the picker row lock that could block product selection.

= 0.3.71 =
Restore default placeholder styling, normalize textarea padding, harden WooCommerce product picker result selection, keep product link targets horizontal, and replace Result CTA open-link dropdowns with aligned segmented controls.

= 0.3.70 =
Apply lighter placeholder styling across all plugin admin fields and normalize textarea padding so Short description sits like a normal field.

= 0.3.69 =
Refine Convert admin UI: keep product link target controls horizontal, fix picker result clicks, use unified circled collapse carets, align product override summaries, replace the Convert tab icon, and soften CTA description placeholders.

= 0.3.68 =
Fix the WooCommerce recommendation card layout, add per-result product link targets, update override summaries before save, collapse hidden recommendations cleanly, and start product search from the first typed character.

= 0.3.67 =
Clean up the WooCommerce product recommendation controls with a compact default picker, inline link behavior control, and quieter per-result overrides.

= 0.3.66 =
Safety: guard against a duplicate or renamed second copy of the plugin loading at the same time, which could fatal with "Cannot redeclare class" and break the site. A second copy now bails cleanly instead.

= 0.3.65 =
Rebuild the WooCommerce product picker as a self-contained chips + search control (no more raw multi-select fallback), and render the open-in-tab and per-type override mode controls as proper segmented controls. Selection is preserved without JavaScript. No option keys, stored data, or PDF output changed.

= 0.3.63 =
Clean up PDF site identity footer toggle CSS so both toggles align from the top without duplicate override blocks.

= 0.3.62 =
Fix Display choice preview/text overlap and align PDF site identity toggles from the top.

= 0.3.61 =
Fix admin layout overrides for Display choices, PDF site identity toggles, and Conversion clicks.

= 0.3.60 =
Admin correction pass: fix compact Display option layout, prevent PDF footer toggle overflow, and tighten Conversion clicks ranking cards. Presentation only.

= 0.3.59 =
Admin density pass: compact Display mode/theme choices, cleaner drop-off and conversion-click analytics, collapsed older recent completions, tighter WooCommerce product mappings, and calmer PDF Content/footer controls. Presentation only; no settings, storage, PDF output, or assessment behavior changed.

= 0.3.58 =
Admin cleanup: flat result-CTA rows (removed gradient tint), calm dot-and-label status across CTAs and integrations, smaller neutral toggles, tighter Content/footer spacing, lighter hairline WooCommerce mapping rows, and the drop-off list collapsed to a summary with the biggest drop surfaced. No settings, storage, PDF output, or assessment behavior changed.

= 0.3.57 =
Admin design system pass: one shared component kit across all tabs. Display scheme and density are now clear segmented rows (distinct from mode/theme tiles); the Conversion clicks card is two metric tiles plus one consistent bar list; unified single-line bar rows, compact metric tiles, calmer tables and status. No settings, storage, PDF output, or assessment behavior changed.

= 0.3.56 =
Admin density and component polish: refined segmented controls, color swatch, and logo controls; calmer card headers and icons; compact single-line WooCommerce product mappings; denser, scannable drop-off list; clearer Data & Privacy grouping. Presentation only; no settings, storage, or assessment behavior changed.

= 0.3.55 =
Admin polish: move telemetry status into Connect > System status (auto-opens from old diagnostics links), add standard status chips, turn the CRM/automation cards into a compact integration list, collapse result CTA rows into accordions, richer WooCommerce empty state, and a sticky save bar on Automate. No settings, storage, or assessment behavior changed.

= 0.3.54 =
Reorganize the admin dashboard into Connect, Display, PDF Studio, Convert, Automate, Insights, and Data & Privacy tabs. No settings, storage, or assessment behavior changed; legacy tab links still work.

= 0.3.53 =
Clarify WP Fusion adapter support and disable unsupported contact sync paths.

= 0.3.52 =
Add WP Fusion lead sync and Uncanny Automator-friendly action hooks.

= 0.3.51 =
Add FluentCRM lead sync for consented anonymous leads.

= 0.3.50 =
Add the lead-captured WordPress action for integration hooks.

= 0.3.49 =
Add drop-off and completion timing analytics for Pro reporting.

= 0.3.48 =
Add Analytics date range controls and conversion click reporting.

= 0.3.47 =
Fix the PDF Studio preview renderer when the CTA section is disabled.

= 0.3.46 =
Refresh user-facing terminology around personality types and result types.

= 0.3.34 =
Use PDF font metrics and baseline-aware text boxes for centered PDF pills and CTA text.

= 0.3.33 =
Refine PDF hero and trait spectrum details for cleaner one-page preview and downloads.

= 0.3.32 =
Redesign PDF Studio around a faithful one-page preview, simplified design choices, and canonical-color CTA blocks.

= 0.3.31 =
Render PDF trait spectrums as neutral rails with position markers instead of filled progress bars.

= 0.3.30 =
Start PDF Studio v1.5 with Pro trait spectrums, secondary style chips, and one-page PDF layout adjustments.

= 0.3.29 =
Fix PDF Design Studio preview spacing so CTA does not overlap the Why section.

= 0.3.28 =
Make the PDF Design Studio preview a scaled fixed-page miniature with template-specific layouts and facet icons.

= 0.3.27 =
Refine the PDF Design Studio Branding and Content and footer controls for clearer grouped settings.

= 0.3.26 =
Refine the PDF Design Studio UI, restore lucide-style result icons, and fix blank previews and header-logo PDF spacing.

= 0.3.25 =
Bump the PDF Design Studio test package version for WordPress upgrade testing.

= 0.3.24 =
Add the Pro PDF Design Studio with templates, vector backgrounds, brand color/logo controls, section ordering, live preview, and sample PDF download.

= 0.3.23 =
Fix the dismissible Connection tab updates card so it leaves the layout cleanly.

= 0.3.22 =
Make the connection updates card dismissible, harden the colored admin menu icon, and fix PDF tab row spacing.

= 0.3.21 =
Refine the Connection tab status card, add a small updates panel, and keep the B5 Persona admin menu icon colored.

= 0.3.20 =
Use Pro preview upgrade overlays for locked Display and Privacy options.

= 0.3.19 =
Fix Display tab spacing after removing outer section containers.

= 0.3.18 =
Restore Display tab preview cards from 0.3.10 and remove outer container cards.

= 0.3.17 =
Redesign Display tab as a visual studio with segmented controls.

= 0.3.16 =
Tone down Display tab selected and locked option states.

= 0.3.15 =
Replace Display tab preview cards with compact setting panels and row selectors.

= 0.3.14 =
Compact Display tab preview cards and reduce card overflow risk.

= 0.3.13 =
Refine Display tab option tile sizing and responsive layout.

= 0.3.12 =
Replace oversized Display preview cards with compact selectable tiles.

= 0.3.11 =
Add first-run onboarding, a clear free API key CTA, and redirect to the plugin page after activation.

= 0.3.10 =
Tighten Display tab option layout, make density differences clearer, and remove noisy question dividers.

= 0.3.9 =
Refine admin and assessment UI, split display controls into theme/scheme/density, and harden registered result gating.

= 0.3.8 =
Move PDF site branding from the result hero to the centered footer area.

= 0.3.7 =
Add Pro PDF owner controls for site branding, footer note, CTA, and result section toggles.

= 0.3.6 =
Replace browser print with a deterministic one-page client-side PDF download for Pro result export.

= 0.3.5 =
Fix result print/PDF output, render exact V2 archetype icon paths, add visible result facet icons, and harden admin tab icon rendering.

= 0.3.4 =
Render V2-style archetype result icons and accent treatment, add Pro print/save-PDF action, gate advanced analytics, and add opt-in Pro result history for logged-in WordPress users.

= 0.3.3 =
Render platform-owned Free/Pro result presentations, including the enhanced Pro result page copy and gating returned by plugin-config.

= 0.3.2 =
Align Display tab preview cards and update the slider preview to show the unanswered ghost-thumb state instead of a preselected midpoint.

= 0.3.1 =
Match the v2 slider UX: unanswered slider starts with a centered ghost thumb, does not preselect "Somewhat", and reveals the selected Likert label only after visitor interaction.

= 0.3.0 =
Redesign the admin dashboard: branded header and tab navigation, connection status hero with onboarding steps, visual mode/theme pickers, analytics funnel/donut/bar charts, copy-to-clipboard shortcodes, and a restyled dashboard widget. UI only; no behavior changes.

= 0.2.5 =
Add Plugin URI and private Update URI headers for beta-safe manual distribution.

= 0.2.4 =
Show the installed plugin version in the B5Tools admin header and Diagnostics tab.

= 0.2.3 =
Make site-wide Display settings control embeds by default. Shortcode display overrides now require override_display="1".

= 0.2.2 =
Add account switching/disconnect controls, connected-account summary, and Pro slider/compact/dark display wiring.

= 0.2.1 =
Add local WordPress analytics, dashboard widget, cleaner admin UI, and backward-compatible telemetry handling.

= 0.2.0 =
Add paged radio UX, browser resume/result persistence, settings tabs, plugin config, and metadata telemetry proxying.

= 0.1.3 =
Fix assessment item parsing, show saved key status, and lock the API endpoint field.

= 0.1.2 =
Fix release packaging so WordPress installs the plugin from a normal Linux-safe archive.

= 0.1.1 =
Add uninstall cleanup and plugin version bookkeeping for clean trial updates.

= 0.1.0 =
Initial private scaffold.

== Copyright and source ==

Copyright 2026 GLORIAPR LTD. Plugin code and original B5Tools artwork are
distributed under GPLv2 or later. Full text: LICENSE.txt

Interface SVG icons adapted from Lucide and Feather:
Copyright 2026 Lucide Icons and Contributors; Copyright 2013-present Cole Bemis.
Licenses: ISC and MIT. Full text: assets/icons/LICENSE-lucide.txt
Source: https://github.com/lucide-icons/lucide

Noto Kufi Arabic fonts: Copyright 2022 The Noto Project Authors.
License: SIL Open Font License 1.1. Full text: assets/fonts/OFL.txt
Source: https://github.com/notofonts/arabic

Personality characters, result previews and logos are original B5Tools artwork
and are distributed under GPLv2 or later. No Pro implementation is bundled.
Readable PHP and JavaScript source is included in this plugin package.
