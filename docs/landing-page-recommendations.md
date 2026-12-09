# Landing page review: five changes to match the app

December 2026. This compares `index.html` (the homepage at naynay.com) with what the product actually is and what is being built. The product side comes from the design repo (`thepinballroom/NayNay_Design`): `docs/design-brief.md`, `docs/decisions.md`, `docs/spec-status.md`, and the specs under `specs/`.

## What the homepage says today

| Section | Message |
|---|---|
| Hero | "The equine ecosystem, completely connected." Owners, barns and pros work from one record. |
| Ecosystem | Three cards. **Owners:** one profile per horse. **Barns:** feed and medication logs, programs, "staff and shifts". **Pros:** document once, plus "scheduling, booking, and payments". |
| Why NayNay | Nothing gets lost between people. Documents are ready when needed. Health and performance are shown together. |
| Features (10) | Horse Profile, Documentation, Scheduling & Payments, Messaging, Natural Language Logging, Event Registration, Competition Integration, Trial & Sales, AI-Powered Insights, Multiplatform. |
| Screenshots | Horse profile, health record, messaging. |
| Pricing | Owners: Free / $10 / $20. Barns: Free / $100 / $200. Pros: "Free, unconditionally." |
| Testimonials | Six quotes (owner, two vets, a buyer, a trainer, a breeder). |
| FAQ | Owners, Barns, Pros. |

## What the app is and where it's going

- **Built and verified in the prototype:** horse profile and health record, vaccinations, diagnostics uploads, pedigree, training progress, competition records with Pegasus linking, the competition insight cards, chat, invitations and connections, multi-horse connect codes, Barn Home with Details, Tasks, Services and Payments, Employees, the Log sheet's quick actions, NayNay subscriptions, and Sales/Invoicing with Stripe Connect payments (mocked) (specs 009, 012, 016, 019, 020, 022, 027, 028, 030, 033, 035, 041, 042, 050, 051, 052, 055).
- **Open work on barns, shifts and payments:**
  - **071 Staff hours, schedule and pay.** Staff clock in and out and see their hours and shifts. Managers set the staff schedule from Employees, review and correct hours, and see what is owed per pay period. Each barn decides whether staff clock in.
  - **073 Boarding, point of sale and customer payments.** A barn connects Stripe and picks how it gets paid (card, bank account, Tap to Pay, cash or check). Board is priced by the month, each horse gets a board plan, and boarding bills monthly as one invoice per owner. There is a point-of-sale checkout, a payments page per customer, the owner's view of what they owe, a split between barn and pro, and what the barn is owed.
  - **075 Wallet.** Lesson packs (for example 5 lessons at $80), credits held in the owner's wallet, a credit that takes a session to $0 at checkout, and payment history.
  - **067 Barn notes and one-time tasks.** Staff on shift see the day's work.
  - **068 Structured programs.** Weekly plans, things done "3× a week", cycles that repeat by week, goals.
  - **062 / 064 Bulk horse creation and AI document onboarding.** "Getting a barn's horses in is the main hurdle to starting" (D-767).
  - **025 / 070 Barn and pro directories.** Unclaimed profiles that the barn or pro can claim.
- **Strategy:** owners first, then barns, with pros' invitations in parallel. "How a barn brings its pros in is the differentiator" (D-877). The brand promise is that a horse's health record belongs to its owner, and a barn or business relationship never gives access to it (`voice-and-tone.md`).
- **Not being pursued:** Trial & Sale (idea 045, deprioritized), partner SSO for event registration (043, still iterating), and Fin AI support (044). The production app has no Stripe integration yet (spec 009, "confirmed by direct research"). The 2% NayNay fee on money processed through Connect is decided (D-370).

## The five changes

### 1. Give barns their own section: what a barn runs on NayNay

**Why:** Barns are the second priority and the main revenue tier ($100 to $200 a month, against $10 to $20 for owners). Right now they get one card and three FAQ answers, and the card talks about feed logs and programs, which is owner-shaped value. Most of the open product work (specs 067, 071, 073, 075) is barn operations, and the site says almost nothing about it. "Staff and shifts" appears once, as a phrase.

**Change:** Add a "For barns" section after the Ecosystem section, built on the barn's real daily loop. Four tiles:

- **The day's work, for whoever's on shift.** Repeating barn tasks and one-time notes, all in one list for staff on shift (019, 067).
- **Staff hours and schedule.** Staff clock in and out and see their own hours and shifts. Managers set the schedule, fix a missed clock-out, and see what's owed for each pay period (071).
- **Boarding that bills itself.** Price board by the month, give each horse a plan, and send one invoice per owner each month, autopaid from the card or bank account on file (073).
- **Bring your whole barn in at once.** Add many horses in one pass, or start from the paperwork you already have (062, 064).

Update the Barns FAQ to match: boarding billing, staff clock-in and hours, and getting horses in fast. Mark anything not yet shipped with an honest "Coming soon" badge (see #4).

### 2. Rewrite Payments as a specific, honest story, with a waitlist

**Why:** The Scheduling & Payments feature card and the Pros FAQ say payments work today ("paid with a card on file", "Yes. Scheduling, booking, and payments are part of the platform"). Production has no Stripe yet. The payments the app is designed for are also much richer than the site suggests. There's a pricing inconsistency too: pros are "Free, unconditionally", but D-370 puts a 2% fee on payments processed through NayNay.

**Change:** Split "Scheduling & Payments" into two cards. Add a short "Get paid through NayNay" band for barns and pros:

- Get paid into your own Stripe account. Card, bank account, Tap to Pay on your phone, or record cash and checks (009, 073).
- Prepay, hold or deposit on an appointment, collected when the visit is done (003, 009, 055).
- Lesson packs and credits: sell five lessons at a discount and the credit applies itself at checkout (075).
- Monthly board invoices, one per owner (073).
- **CTA:** "Payments are in beta. Get on the list." This mirrors the in-app interest flow in spec 060 and gives the site a lead-capture point.

On the Pro pricing card, add one plain line: "Free to use. If you take payments through NayNay, a 2% fee applies to that money only, on top of Stripe's processing fee." Saying it up front builds trust. Finding it later breaks trust.

### 3. Lead with ownership and invitations, and show how it starts

**Why:** The product's main promise and its stated differentiator are both missing above the fold. The hero says "completely connected", which any platform could say. NayNay's actual model, from the brief: invites create connections, connections create access, and the owner controls the health record. The Christmas barn visits (D-877) also need a page that explains "how to start" in seconds.

**Change:**

- Hero subhead (example): "Your horse's record belongs to you. Invite your barn, vet, farrier and trainer, and everyone works from the same record, with only the access you give them."
- Add a three-step "How it starts" strip under the hero: **Add your horse** (only a name is required) → **Invite the people who care for them** (one code or link, even for several horses) → **Everyone logs, schedules and messages in one place.** Use the Log sheet's three kinds of action (schedule, document, upload) as the third step's detail.
- Give each role its own CTA ("I own a horse", "I run a barn", "I'm a vet, farrier or trainer") linking to signup with that role preselected. Signup already asks for a role.

### 4. Trim the feature grid to what the app does, and add what's missing

**Why:** Three of the ten features are not in the product, and testers will notice:

- **Trial & Sales** is a deprioritized idea (045).
- **Seamless Event Registration** depends on partner SSO (043, still iterating). What's built is competition records, an event pass, and linking to Pegasus.
- **AI-Powered Insights** promises "flags potential health or performance risks… with actionable recommendations." What's built are correlation cards: training, intake, rehab and therapy set against competition results (012, 052).

Meanwhile, things the app does well are missing from the grid: Schedule (day, week and month across horses, barn and visits), Programs, Barn tasks, and Invitations.

**Change:** Cut the grid to eight cards that are true today:

1. Horse Profile & Health Record
2. Documentation (exams, vaccines, imaging and lab uploads)
3. Schedule & Visits
4. Programs (weekly plans, "3× a week", goals; 001 and 068)
5. Messaging
6. Log it your way (quick actions plus natural language)
7. Competition records & insights (worded as built: "see training and care next to results")
8. Web, iOS & Android

Remove Trial & Sales. Move Event Registration and payments-only features into a small "Coming next" row with badges, so the vision stays visible without being claimed.

Legacy pages: `index-2025.html` and `index-original.html` repeat the old claims and are publicly reachable. Remove them or add `noindex`.

### 5. Replace the placeholder social proof and screenshots with the real product

**Why:** The testimonials read as invented ("Ellen Equinity", a horse named "Hoof Hearted", "Justin Farnandes"). One praises finding a horse through review and video calls, which is the Trial & Sale flow the app doesn't offer. Fake-looking quotes on a beta site cost more trust than they win, and they may raise FTC endorsement concerns. The three screenshots show only owner and vet surfaces, so nothing on the page shows a barn manager's world.

**Change:**

- Remove the testimonials until there are real ones. Collect them during the barn visits, or from the friends-and-family feedback form. In the meantime, use a "Built with barns in ___ and ___" strip or a founder note.
- Replace or extend the screenshot tabs with current prototype screens: **Barn Home**, **Schedule (week)**, **Staff hours**, **Boarding invoices / Payments**, alongside the horse profile. Label them by role: Owner, Barn, Pro.
- Later, once specs 025 and 070 ship, add a "Find your barn / Find a pro" search entry. Directory profiles are claimable and public, and would also give the site SEO surface.

## Suggested order

1. **#4 and #5 first.** They are mostly deletions, and they remove claims the product can't back.
2. **#3** for the Christmas barn visits.
3. **#1 and #2** together, as the barn and payments story. Use "Coming soon" labels until 071, 073 and 075 reach production.
