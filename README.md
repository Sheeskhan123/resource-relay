# ResourceRelay v4.7 — Low-input Live Helpers

**[Open the website](https://sheeskhan123.github.io/resource-relay/)** · [Download full source archive](https://github.com/Sheeskhan123/resource-relay/raw/main/ResourceRelay-Public-Source.zip)

Built for the Open Agentic Web Challenge. ResourceRelay v4.7 contains fourteen working workspaces, an animated decision-intelligence atlas, evidence validation, multi-agent resource search, and accessible constraint-based planning. The optional real AI studio needs a compatible visitor-selected provider credential; the local planner is free and does not use a model.

The GitHub Pages workflow extracts the `site/` directory from the source archive. This release is configured for distinct manifest paths on the same GitHub Pages origin. Public HTTPS availability, provider inference and the official Stage 1 conformance check must be verified after deployment. Local root and staged subpath integration tests used scripted model responses, never real provider calls.

A student can identify useful equipment, study spaces and open learning resources in a single request, then check time, cost and accessibility constraints. Three independently discoverable agent sites expose public read-only catalog tools. The coordinator delegates planning to a separate feasibility agent and validates candidate IDs against deterministic business rules.

## Important distinction
- **Local Resource Planner:** a real deterministic combination solver; no LLM, credentials, network calls, payments, reservation or live university inventory. The equipment and space catalogs are illustrative. Learning links are public; durations are suggested blocks. Saved plans stay in localStorage.
- **Live Agent Studio:** runs the official browser agent runtime, using a visitor-selected model provider. The reference runtime asks before cross-origin contact; agents make read-only requests, then the coordinator checks the chosen plan. No real provider key is shipped. Own key or competition credits are needed for live AI; model calls may cost money.
- This release is configured for public GitHub Pages deployment; the running site, actual provider access, and submission status must be verified separately. The competition's published rules require public HTTPS, working live behavior, public YouTube demo under two minutes with entrant explanation, screenshots, and conformance. No claims of a real live LLM test unless separately verified.

## Local run (Node 22+)
Extract ZIP, open the ResourceRelay folder in a terminal, then:
```sh
npm run build
npm start
```
Open http://127.0.0.1:8080/ in Chrome. Three providers serve on ports 8081, 8082, 8083. The official static server sets CORS for public manifests, runtime artifacts and discovery files. Use **Resource Planner** without key; use **Live AI Studio**, open AI model settings to select a compatible provider and privately enter your key. The official runtime stores the profile in the browser; use a low-spend key, remove saved setup when finished. Never share API keys or add payment details for the competition without understanding the cost.

## Public deployment: rebuild before hosting
The default build uses localhost peer links to verify cross-origin behavior. For a hosting deployment:
```sh
RR_PUBLIC_BASE=https://YOUR-HOST/rr RR_GEAR_BASE=https://GEAR-HOST/ RR_SPACES_BASE=https://SPACES-HOST/ RR_LEARN_BASE=https://LEARNING-HOST/ npm run build
```
If separate peer hosts are not available, omit peer base variables to generate HTTPS subpath links under the main host. Separate origins provide a stronger cross-origin consent demonstration. Publish only the `site/` directory to the root host; each optional separate host receives its corresponding `site/peers/<slug>/` directory. Confirm public access to agent-manifest.json, *.network.json, links.json, agent-mcp.json and .well-known files with CORS from other sites. Do not block framing of the bridge. Serve HTTPS and correct MIME types; use restrictive headers where compatible with the upstream runtime (see upstream documentation). Verify hosted calls with an actual provider and authorized test key, repeat validation and browser tests, then record the entrant's own explanation. Do not submit the local-only build or standalone preview as the final site.

## Specification / attribution
- Competition rules: https://cognizant-agenticweb.devpost.com/rules
- Submission-start spec (MVP Profile 0.2, commit e4a8727d5c6807233b8976f28494bbdac7bc1c6e): https://github.com/cognizant-ai-labs/agentic-web/blob/e4a8727d5c6807233b8976f28494bbdac7bc1c6e/docs/worldwide_agentic_web_mvp_spec.md
- Official reference runtime and generator, fetched Dec 30 from commit 7d00d2bb923befe3646601a513a8fcd0c816bb74: https://github.com/cognizant-ai-labs/agentic-web/tree/7d00d2bb923befe3646601a513a8fcd0c816bb74/skills/agentify-website. Apache-2.0 license preserved in tools/UPSTREAM-LICENSE and each runtime. Source-generated network definitions use Neuro SAN HOCON data model and official builder; CRUSE is optional and not used. Original project interface, local solver and resource catalogs. Disclose AI coding assistance honestly; review and understand your own entry.
- Public learning links: CS50, Khan Academy, MDN, OpenStax, freeCodeCamp. No affiliation, data scraped, or branding borrowed.

## Tests
`npm test` covers four network validations, exact totals, ranking, accessibility, invalid IDs, invalid input and three peer catalog searches. `python tests/browser-test.py` requires Playwright and a working Chromium binary and starts from the already running local servers. `tests/live-runtime-test.py` tests the actual reference runtime with a fully intercepted synthetic model response (no provider traffic and no claim of real inference).

## v2 motion design
The original agent data, planner, local storage, and peer runtime were preserved. A rotating perspective-projected 3D wire globe, moving data particles, clickable floating resource cards, animated gradient, counters, scroll reveals, responsive tilt, timeline entry and constraint-solver progress bars run natively in the browser with no external libraries. Motion pauses when the page is hidden, the graph is offscreen, or the device requests reduced motion. The canvas is a **network illustration**, not a record of live agent traffic. The local progress animation visualizes the deterministic solver's actual results; never describe it as a real model call.

The first page has an **Ask AI** button and the official runtime's chat and key fields carry `data-agent-check` marks to improve judge accessibility. `npm run build` preserves these marks. The official conformance checker could not run on the cloud machine due to a Node OS networking permission error; it still must be run on a supported computer and final HTTPS site. Local cross-origin browser scripted tests are not the official Stage 1 gate or live model test.

Generate the offline animation preview with `node tools/preview.mjs` and open the generated HTML in Chrome. `python tests/motion-test.py` checks changing actual canvas pixels and node transforms, device preference changes, mobile fit, reduced motion, scroll reveals, local planning, clickable provider cards, and no remote requests.

## v3 Command Center
- 10 functional workspaces and a 24-resource catalog (15 explicitly illustrative campus resources, 9 public learning resources).
- Compare Lab enumerates constraint-valid resource combinations exactly, supports four ranking modes, compares two choices and exports an analysis JSON. IDs passed from a peer search are enforced by the comparison action.
- Recovery Lab simulates an unavailable resource or changed **total** time/budget. Completed resources and their costs/durations remain protected. The algorithm finds a feasible alternative or clearly reports an impossible scenario, and identifies retained, removed and added resources. It labels partial coverage.
- Session Studio saves a private checklist, progress and actual user-marked completed steps, reuses recovery, provides a real local focus timer, and exports a calendar file; nothing is actually reserved or added to a calendar automatically.
- Favorites persist locally and can constrain preference ranking. The original offline planner, animated globe and live Open Agentic Web browser runtime remain.
- Two new read-only, grounded website actions (compare_plans, recover_plan) registered in the official runtime and bridge. No live LLM calls were made; the browser integration tests deliberately intercept model replies and run the actual tools/peer manifests/bridges.
- New resource link sources: official Python tutorial https://docs.python.org/3/tutorial/index.html, MIT OpenCourseWare https://ocw.mit.edu/, University of Colorado PhET https://phet.colorado.edu/en/simulations/browse, and GitHub Learn https://learn.github.com/ (skills.github.com redirect). Learning links may need internet; some exercises may require an account. Durations are suggested blocks, not course completion times.
- Build `node tools/preview.mjs` for the standalone animated preview. Run `npm test`, `python tests/v3-browser-test.py`, `python tests/motion-test.py` and local server + `python tests/live-runtime-test.py` for regression checks.

## V4 — Decision Intelligence & Evidence Studio
- Twelve working workspaces; two new decision tools complement the original planner, compare, recovery and session flows.
- Opportunity Atlas computes a dynamic grid (up to 25 scenarios) around a user's budget/time limits. Each tile counts exact qualifying combinations and reports maximum coverage; click to inspect the top verified combination or identify unmet coverage. Adjustable intervals, target coverage, accessibility requirement, import current planner brief, JSON export, and one-click handoff to Evidence Studio. These are hypothetical static-catalog counts, never availability or booking claims.
- Evidence Studio validates manually selected IDs against seven independent rules (known IDs, unique 1–3, distinct categories, topic, accessibility, total budget, total time), provides valid/failing examples and downloadable verification JSON.
- A sanitized browser ledger records only actual completed runtime span categories, allowed status labels and rounded durations for the most recent 500 events. No raw errors, prompt, provider URL, request/response, IDs, user context or key is exported. It does not certify model provenance or answer correctness. Empty offline ledger stays honestly empty.
- `website_inspect_candidate` and `website_opportunity_atlas` add two real read-only actions to the feasibility agent and bridge contract. The local snapshot simulation is specifically labeled separate from live partner availability.
- Animated native-CSS perspective tile illustration, sweeping highlight, staggered interactive scenario matrix and verification ring/check receipts. Existing rotating interactive network globe and motion system are preserved; the device reduced-motion preference applies to the new UI.
- `node tools/preview.mjs` builds `../ResourceRelay-V4.2-Kinetic-Studio.html` as a local/offline review file, not a live submitted site. The standalone preview intentionally excludes live AI; the published source bundle includes the reference runtime.
- `npm test` includes 39 regression tests; `python tests/v4-browser-test.py` checks v4 desktop/mobile interactions, real motion transforms, exports, pre-existing no-network offline guarantees, and reduced-motion behavior. `python tests/live-runtime-test.py` runs actual local browser runtime interoperability and new read-only actions with synthetically scripted provider output intercepted by Playwright; no real provider call, credential, or organizer conformance claim. Run server and test from same environment.

## V4.1 — verified defect fixes
- Coordinator prompt now computes partner tool names using the reference runtime's URL-path sanitization rules, including a main site hosted at a subpath (e.g. GitHub Pages). This fixes mismatched tool names in deployed instructions without changing the pinned reference runtime.
- Public `compare_plans` rejects unsupported `favorites` ranking rather than falsely returning zero-favorite results; local Compare Lab continues to support browser-only favorites. This does not expose stored private favorites to other sites.
- The same tab restores Live AI Studio after the reference runtime reloads on **Save and start**. Only the workspace name is recorded by the app's session flag, never a key. Existing model-profile storage remains in the reference runtime.
- 39 Node tests, old and new desktop/mobile offline browser and motion tests. `tests/ui-key-setup-test.py` clicks the actual UI with a fake test string and intercepted model response; no external provider accessed. `tests/live-runtime-test.py` verifies actual generated tools match coordinator instructions and all peer bridge workflows. For standard local testing start `npm start`, then run the tests on that computer.
- To test a hosted subpath locally without overwriting the default generated build: copy the source directory into a temporary folder, change into that copy, build with `RR_PUBLIC_BASE=http://127.0.0.1:8090/resource-relay node tools/build.mjs`, copy its `site/` directory to a staging directory called `resource-relay`, and from the staging directory run `python <original-project>/tests/subpath-serve.py 8090`. Run `RR_TEST_BASE=http://127.0.0.1:8090/resource-relay python tests/live-runtime-test.py` and `RR_TEST_BASE=http://127.0.0.1:8090/resource-relay python tests/ui-key-setup-test.py` from the original project. This staging server sends local test CORS headers; this validates paths and browser behavior but not a public host, public TLS, public CORS, real model inference or official conformance.
- Competition gate remains unresolved until the deployed public HTTPS site and the official Stage 1 checker are verified, and a compatible real provider is tested. Use a genuine authorized provider key privately. Demo must include entrant's own explanation and a publicly visible YouTube video under 2 minutes.

### Connection reliability hotfix (Dec 31, 2026)

Provider model catalog discovery now has a six-second deadline and visible checking status in Save and Send. A timed-out or unavailable catalog no longer prevents trying the configured provider. A successful catalog still rejects an unavailable model, with a clear chat message. The test reproduces the original silent stall, then verifies the fix in a phone-sized browser against intercepted catalog and completion responses. No actual provider account or inference was used. See `tests/connection-preflight-test.py`.


## V4.2 Kinetic Intelligence Studio
- Public-facing motion and layout refresh: luminous orbit paths, schematic scan sweeps, polished network nodes, scroll-triggered panels, mobile-first hero actions and four working Mission Control shortcuts. Existing twelve workspaces remain intact; two additional offline tools are described below.
- The Live Activity cards count **actual completed runtime spans** by kind and non-OK status, never infer successful inference. No request, response, key, provider URL or user text is captured by the new counters. The illustration is explicitly not live traffic.
- Preserves the v4.1 provider connection hotfix, conformance artifacts, data and local-state schema. The local solver remains independent of credentials. No actual provider inference was made in this visual update.
- Animations are enabled by default without an on/off switch; the device’s reduced-motion preference is honored, including changes while the page is open. Earlier saved motion-toggle values are ignored; no new dependencies.

## Student tools (additional v4.2 workspaces)
- Learning Pathways: exact bounded subset search over the publicly linked learning catalog. Choose topic, duration, and maximum one to four blocks; rank by breadth or time, show a stable timed sequence and export Markdown. Suggested study blocks do not guarantee course completion.
- Campus Request Desk: choose one to three illustrative campus resources or import the current resource plan, provide optional date/budget/access needs, generate an editable inquiry explicitly requesting actual confirmation, copy or download locally. No contact or booking occurs.
- Motion control is removed; animations follow the device accessibility preference and ignore obsolete saved toggle state.

## V4.3 Kinetic Topology
Mobile-first first-screen animated resource graph, independent SVG traveling traces and orbit satellites, higher amplitude floating cards, staged text and scroll reveals. Visual paths are topology illustrations, not fabricated requests. All 14 workspaces, model setup and public network artifacts remain unchanged. Reduced-motion follows OS preference, and no visible motion toggle is included.

Versioned stylesheet and motion script URLs avoid stale cached visual assets after upgrades.

## V4.4 Feature Motion
All 13 non-overview workspaces now feature individual animated workflow illustrations (clearly labeled, not live agent claims), paired with genuine result-change transitions, plan and timeline cards, comparison/atlas cells, evidence receipts, directory filters, learning pathway blocks, inquiry drafts and live trace counters. The original overview keeps its kinetic network visualization. Animations are mobile-first and use the OS reduced-motion preference, without a visible toggle. Existing data, tools, provider configuration and network artifacts remain unmodified.

### V4.5 live connection recovery
The selected live provider and model are preserved. Explicit HTTP 502/503/504 responses before a stream starts receive at most two bounded retries, respecting short Retry-After hints and the existing 90-second whole-turn deadline; long Retry-After hints and 400/401/403/404/429 responses stop without automatic retries. The chat reports recovery progress, preserves an unsent retryable prompt after a failed turn, and rejects empty or provider-error streams instead of claiming a live answer. No provider keys, automatic model switching or paid proxy are included. A compatible authorized provider and working upstream inference are still needed. 

### V4.6 Groq connection compatibility
Groq's OpenAI-compatible API documents `messages[].name` as unsupported. The Groq transport now omits this property while retaining tool-call IDs, tool results and internal trace names. Groq requests use a 1,024 completion-token ceiling and low reasoning effort on supported Qwen 3.8 and GPT-OSS models to reduce output pressure on the free-tier token rate limit. The app does not change the selected model, remove tool schemas, retry HTTP 429, bypass quota, or provide a fabricated local answer. An incomplete output is explicitly reported. Public HTTPS Groq preflight allowed the site origin and authorization/content-type headers; an unauthenticated model catalog returned 401, as expected. Real inference requires the user's valid key and enough provider quota.

Groq setup: paste the key privately first (the form detects Groq and fills its default); open Advanced settings, choose your listed model, then click Save and start. Confirm that the In use line shows the intended model after reload. Send “Hello. Please reply in one short sentence.” as your first test. A complete student-resource workflow can require many separate model requests (the controlled exhaustive regression generated 18, using test responses only). A free-tier account may exceed its per-minute request or token allowance; wait for the provider quota reset rather than repeatedly retrying.

### V4.7 optional low-input live helpers
The full agentic studio remains unchanged. Two explicit Groq-only helper buttons use the saved provider/model and one genuine, bounded, history-free request each, with no tools or automatic retry: a tiny connection check, and a brief AI explanation of the user's selected locally verified plan. The latter sends only catalog IDs, names, category, access, costs, durations and exact local constraints/totals; it does not book resources or contact peers. Both are labeled separately from agentic workflow evidence. An explicit provider failure never generates a replacement answer. A controlled browser test verifies request sizes and wire behavior; it does not prove a real provider account has quota. The provider may still reject either request if its limit is exhausted. Use the full Ask AI studio for competition agent interoperability. 
