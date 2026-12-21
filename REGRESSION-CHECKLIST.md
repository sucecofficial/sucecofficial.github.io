# SUCEC regression checklist — every future version, before delivery

Same problem must never repeat. Check every item headless + screenshot, day and night, laptop and phone, EN and BN. Do not deliver if any item fails.

## Hero / Padma Bridge vehicles
- [ ] Home hero: bus, car and truck visible on the bridge deck, moving both directions (screenshot at two times, positions differ)
- [ ] Vehicles still visible with prefers-reduced-motion ON (static on deck, never parked off-canvas)
- [ ] Vehicle images embedded/load with images folder present AND missing (no broken-image gap)
- [ ] Hero logo + university badge visible, not blank circle; headline/buttons readable day + night

## Logos / banners / photos
- [ ] Header logo, panel menu logo, ID card preview logo, Gallery Committee/Faculty previews all load (fallback works)
- [ ] Committee + Faculty banner group photo loads; Dean photo loads; member photos load
- [ ] No broken-image icon anywhere: home, committee, faculty, members, events, gallery, ambassadors, donate, join

## Loading / JS errors
- [ ] No stuck "Loading..." on any route; watchdog Reload appears only on real failure
- [ ] Zero JS console errors on: home, about, events, committee, faculty, ambassadors, donate, join, contact, card, verify, members, member, student, teacher, admin
- [ ] Join page form + ID preview render even if settings/Supabase slow or unreachable
- [ ] Supabase/CDN failure shows a clear English connection message, never a blank page or developer text

## Drag reorder
- [ ] Dashboard cards drag before/after/above/below with indicator, order saved after reload
- [ ] Panel menu drag reorder works per panel; Events/Notices/Public Site/Logout stay at bottom in Member/Student/Teacher panels

## Animation
- [ ] Login + panel: real aurora movement, twinkling stars, snowfall, diagonal shooting stars; no fake horizontal lines, no baked streaks in photo
- [ ] Panel/login background full-screen, no side gaps; photo fixed, only sky moves
- [ ] Notice ticker rolling; snowfall particles white, panel-excluded

## Phone / day-night / EN-BN
- [ ] Phone = laptop arrangement only smaller; home bar all options + Donate + EN/বাংলা + Join, brand name never wraps letter-by-letter, no sideways scroll
- [ ] Day mode: tag/badge text black/readable; night mode: white/readable; inactive pills checked in day mode
- [ ] EN mode: all English, no Bangla/Banglish UI text except EN/বাংলা toggle and literal reference word; BN mode: Bangla, exact English restore on switch back
- [ ] Plain zero everywhere (no dotted/crossed zero); no 01/02/03 decoration

## Content / routes
- [ ] Home sections all present in order, none empty/pale: stats, about, what we do, events, news, courses, committee, gallery, facilities, strategy, become a member, how to join, CTA, FAQ + ask bar, contact/emergency
- [ ] Footer only "Website by Md. Siyam Pathan"; no visible Blogger/BD ThemeShop mention
- [ ] AI Assistant icon-only round logo, no label/pill/green dot; sun/moon toggle works
- [ ] Member ID/verify/members login gate intact; shared portals show certificate notice only
- [ ] News: Admin Panel news shows; if SQL not run, section hides cleanly instead of breaking
