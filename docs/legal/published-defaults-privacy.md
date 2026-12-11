# Privacy Policy: published defaults

How each `[CONFIRM]` (and each bracketed placeholder) in `docs/legal/privacy-policy.md` was resolved when it went live in `privacy.html` (effective December 11, 2026). "Revisit" means the founder should check it, ideally with counsel.

| # | Section | Default published | Revisit? |
|---|---|---|---|
| 1 | At a glance, 1.1, 23 | Company is "NayNay". No legal-entity suffix, state of incorporation or mailing address. Contact by email only. | **Yes**: add the legal entity name, and consider adding a mailing address for privacy requests |
| 2 | 1.3 | Employees and applicants are excluded from this policy. Dropped the promise of a separate applicant notice. | Yes, if careers.html takes applications |
| 3 | 2 (Owner) | Dropped "lessee or agent" from the Owner definition. | Only if lessees or agents get owner-level access |
| 4 | 3.1 | Social sign-in described as "where we offer that option", no providers named. Professional license verification not mentioned. | No |
| 5 | 3.1 | Audio is processed into text. No statement on whether raw audio is stored. Photo location metadata "may" be present. No promise to strip it. | Yes: decide audio storage and metadata stripping, then say so |
| 6 | 3.2, 13 | Invitations: "may send a limited number of reminders". Non-user invite data kept "as long as needed", not the draft's [90] days. | No |
| 7 | 3.3 | Precise location: "Some App features may ask to use" it, only with permission. | Yes, if no feature uses it, delete |
| 8 | 3.5, 3.6 | Integrations and registry imports given as examples with "may" / "where available". No planned list. | No |
| 9 | 4.3 | Kept the Owner-controls / contributor-authors / NayNay-hosts split. Dropped "keeps the right to access what they contributed". | Yes: check this matches the Terms' content-ownership clause |
| 10 | 5.1, 8.4 | Platform fee: "any applicable fees disclosed to you". No platform fee named. | Yes, once the fee model is final |
| 11 | 5.1 | Kept "we do not make solely automated decisions with legal or similarly significant effects". | Yes, if automated fraud blocking is added |
| 12 | 5.2 | GDPR legal-bases table condensed to 8 rows, framed as "intended for U.S. users". | No |
| 13 | 6 (intro) | AI Features listed as natural-language logging and insights, plus "we may add or change AI Features". Summaries and search dropped. | No |
| 14 | 6.1 | AI providers not named. "We aim to send only what the feature needs." No pseudonymization promise. | No |
| 15 | 6.2 | "Under our agreements, AI model providers may not use your content to train their models." | **Yes**: confirm every provider's commercial terms or DPA actually say this |
| 16 | 6.3 | Providers "may keep inputs and outputs temporarily, as permitted by our agreements". No [30]-day figure, no zero-retention promise. | No |
| 17 | 6.5 | Option A/B/C replaced: NayNay does not train generative AI models on your content. It may use de-identified, aggregated information to improve and evaluate features. No opt-out setting named. | **Yes**: this rules out fine-tuning on de-identified user content without a policy change |
| 18 | 6.6, 6.7 | No AI-entry labels promised. Per-horse and org AI toggles dropped. The only choice described is "don't use AI Features". | Yes, once toggles ship |
| 19 | 7.1 | Illustrative role/permission matrix removed. Replaced with a general description (vet sees health, trainer sees training). | Yes: add the matrix back once it is final |
| 20 | 7.1 | Public Pro/Barn directory not mentioned. | Yes, if a directory launches |
| 21 | 7.2 | Share-link behavior (public, expiry, revocation) not described. | Yes, if share links ship |
| 22 | 7.3, Annex B | Vendors listed by category only. Named: Stripe, Google Fonts, FormSubmit. Supabase and the AI vendors not named. No promise of a public subprocessor list. | No |
| 23 | 7.5 | Kept the scopes table and "we review Partners". Dropped "Partners must agree to developer terms". Revocation is "from your NayNay account or by contacting us". No settings path. | Yes: publish developer terms, then restore that sentence |
| 24 | 7.7 | Dropped the promise to notify users before legal disclosures. Animal-welfare disclosures only "where legally required". | No |
| 25 | 7.10 | NayNay does not sell or license horse health data. May share aggregate statistics. | No |
| 26 | 8.1 | Stripe Connect named. Account type and onboarding method not described. | No |
| 27 | 8.3 | Kept Stripe's required disclosure sentence and links. Dropped the Canadian credit-agency sentence (U.S.-only market). Dropped "independent controller". | Yes, if Canadian payees are ever onboarded |
| 28 | 8.5 | "Stripe or NayNay may issue" 1099-Ks. | No |
| 29 | 9.1 | Cookie categories cut to Essential / Analytics ("may be used") / Advertising (none). No analytics tool named, no session replay, no cookie-settings link. | **Yes**: name the analytics tool, and add a consent tool if one is used |
| 30 | 9.2 | Google Fonts named. FormSubmit relays the contact form to the company inbox. | No |
| 31 | 9.3 | "Our Apps may use SDKs"; "we do not use your advertising identifier for advertising". | Yes: align app-store privacy labels |
| 32 | 9.4 | GPC honored as an opt-out "where the law requires". Dropped the "also turn off analytics" promise. | No |
| 33 | 9.5 | DNT: not honored, with a short reason. | No |
| 34 | 10.1, 10.3 | No settings paths ("may be able to control ... in your account or device settings"). | No |
| 35 | 10.4 | SMS: "NayNay does not currently send text messages". Consent first and STOP if added. | Yes, before any SMS (10DLC, TCPA) |
| 36 | 11 | Section 11 logic kept, hedged with "may" (seller access may end, previous-owner details may be limited, connections may reset). Professional records stay with the horse. Removed connections lose new information but may keep their own authored records where they have their own obligations. Dropped the ownership-dispute confirm. Attribution after account deletion is "to you or to a former user, depending on your role". | **Yes**: confirm product behavior matches |
| 37 | 12.2 | Export not promised. Users told to "keep your own copies". | Yes, once export ships |
| 38 | 12.3 | Kept "the Owner authorizes the vet to share through NayNay". No in-app authorization step promised. | Yes: counsel review of state vet-confidentiality laws |
| 39 | 12.4, 12.5 | NayNay is the Barn's service provider for staff data. DPA offer and the 12.5 controller/processor decision dropped. | Yes, if selling to larger barns |
| 40 | 13 | Kept the draft's unbracketed periods: account 30 days, transactions 7 years, Stripe verification status life + 7 years, privacy-request records 24 months, suppression lists indefinitely. All bracketed periods ([35], [30], [2], [4], [12–24], [25], [3], [90]) replaced with "as long as needed for the purposes described, then deleted or de-identified". | Yes: confirm 30-day account deletion is real |
| 41 | 14 | "Industry-standard safeguards, including encryption." Encryption in transit and role-based access only. No at-rest, MFA, audit or SOC claims. Added security@naynay.app. | No |
| 42 | 15 | Kept the rights list. Dropped "we extend state rights to everyone". Now says "you can ask ... we will respond as required by applicable law". Export formats and AI toggle dropped. | No |
| 43 | 16 intro | State list named generically (CA, CO, CT, VA, TX, OR "and other states with comprehensive privacy laws"). | No |
| 44 | 16.1 | CCPA table kept. Photo GPS shown as "location metadata in photos you upload". The [CONFIRM] on biometric/education claims was resolved by keeping only "We do not collect biometric information". | No |
| 45 | 16.4 | Sensitive-data consent is "for example through your device's permission prompt". No custom consent screen promised. | No |
| 46 | 16.5 | Requests by email only. No in-app path and no toll-free number (relies on the online-only exception). | Yes: counsel to confirm the email-only exception |
| 47 | 16.6 | Verification through the account email, not "signed in to your account". | No |
| 48 | 16.8, 16.12 | Financial-incentive and WA MHMDA confirms dropped. Statements kept. | No |
| 49 | 16.10 | Appeals kept. State AG URL list dropped; now "you may contact your state Attorney General". | No |
| 50 | 16.13 | Request-metrics paragraph dropped (only applies at 10M+ consumers). | No |
| 51 | 17 | Short GDPR/UK/Swiss rights list. EU/UK Article 27 representatives dropped. EDPB/FDPIC links trimmed to the ICO plus "the authority where you live". | Yes, if EU/UK users are ever marketed to |
| 52 | 18 | Short Canada paragraph. Québec privacy officer and Law 25 notes dropped. | Yes, if Canada becomes a market |
| 53 | 19 | Data processed in the U.S. "Appropriate safeguards, such as standard contractual clauses, where the law requires." No hosting region named, no Data Privacy Framework claim. | No |
| 54 | 20 | 18+ only, no minor accounts. Minors' information only when an adult with authority enters it. | No |
| 55 | 22 | Material changes get email or in-app notice "before the change takes effect". No [30]-day figure. "Continued use = acceptance" not used. Previous versions on request. | Yes, if a fixed notice period is wanted |
| 56 | 23 | Contacts are privacy@, legal@, support@ and security@. info@ dropped. Mail, DPO and representatives dropped. | No |
| 57 | Annex A | Internal "link this from..." checklist removed. URL is https://naynay.app/privacy.html. | Yes: add Notice at Collection links at sign-up and on the forms |
| 58 | 1.4 | The Terms are called "NayNay Terms of Service", to match the other agent's rename. | Check it matches the final terms.html title |
