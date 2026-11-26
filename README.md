# B5 Persona - Personality Assessments

Version **0.5.17**. Local Free release; WordPress.org submission is pending.

The library footer now has space above and below its divider. Its Arabic note
uses a concise explanation of individual differences within the same type.

Eight original SVG personality characters now appear in the type library, type
guides and shared Free/Pro results. Rounded portrait panels preserve the approved
type colors and keep guide/result headers side by side at narrow widths. Image
downloads and supported native sharing use avatar-led 1080 × 1350 PNG posters.
No preview URL flags are required.

Shared assessment and result labels now describe personality rather than only
workstyle. The hosted English/Arabic type guides cover everyday habits,
relationships and personal choices as well as work. Update the backend content
alongside this package; guides are cached in WordPress for up to 24 hours.

Type guides now adapt their number gutter and strength columns to the theme's
actual content width. This shared correction also applies when Pro is active.

This update adds paid-account download guidance and bounded verified Pro access.
Display previews show a complete sample question, with corrected RTL progress.
Arabic owner headings and dialogs explicitly use the bundled Arabic font.

B5 Persona is the free WordPress core for the hosted B5Tools service. The
WordPress.org package uses `b5-persona/b5tools.php` and the `b5-persona` text
domain. Existing option, table, shortcode, block, hook and API identifiers are
retained so beta settings and stored records remain available.
The optional **B5Tools Pro 1.0.6** add-on is maintained in the sibling
`b5tools-wp-pro` repository and requires this core.

## Features

Free includes the paged assessment, basic personality result, English/Arabic,
RTL, responsive layout, light/dark, theme-aware styling, browser recovery,
optional sharing, personality guides, blocks and shortcodes, connection and
basic local counts. The Pro tab shows clearly labelled feature examples on
the same page. Eligible paid accounts get a download action; other accounts can
review plans.

Pro owns detailed results and PDF Studio/export, slider/Editorial/compact
presentation, member results/history, result offers and WooCommerce mappings,
lead capture/result email/CRM/webhooks, and advanced analytics/CSV exports.
Both the dependent add-on and a hosted Pro entitlement are required. Installing
the add-on alone does not grant paid access.

The B5 Kickstart theme and B5 Kickstart Companion demo-content plugin are
separate products; neither is required by this assessment plugin.

## Install or upgrade

Requirements: WordPress 6.2+, PHP 7.4+, a B5Tools account, outbound HTTPS to
`b5tools.ly`.

1. For an existing `b5tools-wp` beta, deactivate Pro and the old Free copy.
   Install and activate B5 Persona from the `b5-persona` ZIP.
   Update Pro to 1.0.6 or later before activating it. Remove the inactive old
   Free copy after checking settings and saved records. New installations can
   install and activate B5 Persona directly.
2. Open B5 Persona, confirm the site domain, and connect the site to your account.
3. Insert the Assessment block or `[b5tools_assessment]` on a page.
4. After payment is confirmed, open Downloads in your B5Tools account. Upload
   and activate the B5Tools Pro ZIP alongside B5 Persona. It reuses the connection
   and existing options; it has no separate setup. The archive contains no account credentials.

`locale="en"` or `locale="ar"` chooses an embed's language. A stable
`instance="homepage-main"` keeps browser recovery associated with that embed.
New embeds follow the site's language. The owner interface follows WordPress.

`[b5tools_assessment override_display="1" scheme="dark"]` overrides the
site-wide appearance for one embed. Free uses Clean, paged radio and comfortable
density. Unsupported legacy paid choices fall back without rewriting options.
Legacy `theme="dark"` still maps to Clean with the dark scheme.

`[b5tools_personality_types]` or the Personality Types block publishes the
eight guides. Display can link results to your own published guide page.

## Data and removal

Free owns the existing option names and results/leads/events schema migrations.
Pro removal, plan downgrade and uninstall preserve prior settings and records.
Stored paid data is dormant while the feature is unavailable and resumes when
Pro and its entitlement return. Neither uninstall script purges shared data.

Browser recovery is owner controlled and stores answers/results on the visitor's
device. Basic local analytics uses metadata events. WordPress does not store
raw answers or full results by default. Pro's optional member history and lead
capture store result summaries/contact information in WordPress only when the
owner enables those features.

## External service

This is a thin client, not an offline scoring engine. The hosted B5Tools API
loads assessment content, scores answers, checks plans/quotas and receives
service diagnostics. Credentials stay behind WordPress's AJAX proxy.

Connection sends site URL/domain, plugin version and connection credentials.
Scoring sends answers to B5Tools; raw answers are not saved in its application
database by default. Operational metadata can include request time, credential
prefix, environment, normalized site/domain, quota use, event type and diagnostics.
Metadata telemetry excludes raw answers, names, emails and full trait vectors.
Optional Pro integrations use WordPress and the providers the owner selects;
the owner's privacy notice must describe those choices.

Operator: GLORIAPR LTD. [Terms](https://b5tools.ly/legal/terms),
[Privacy](https://b5tools.ly/legal/privacy),
[Subprocessors](https://b5tools.ly/legal/subprocessors). Contact: hello@b5tools.ly.

## Local development

Translation extraction/compilation tools live in Free and accept a Pro root
and domain argument. Shared Arabic phrases are authored once in Free, with
Pro feature copy layered into its compiled catalog. See languages/README.md.
Lifecycle checks require the isolated b5sharedqa_ fixture and loopback API:
`tools/check-split-wordpress.php`. They refuse other databases.

Run `tools/package.ps1` for a versioned ZIP in the established outputs folder.
Private Pro delivery and native Pro updates are implemented and tested against
the local backend. Production storage, deployment and directory publication
remain release work. Current ZIPs are local test builds.

Previously verified Pro access can survive a temporary outage for up to 48 hours,
bounded by the known subscription expiry. Free remains available if verification
expires. Pro settings and records stay stored for renewal.

License: GPL-2.0-or-later; bundled fonts retain their SIL Open Font License.
