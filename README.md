# ResourceRelay v3 — Student Resource Command Center

**[Open the website](https://sheeskhan123.github.io/resource-relay/)** · [Download full source archive](ResourceRelay-Public-Source.zip)

Built for the Open Agentic Web Challenge. The browser-based local planner needs no account or key; the optional real AI studio needs a compatible visitor-provided model credential. Current deployment uses three distinct manifest paths on the same GitHub Pages origin. The cross-origin browser behavior was tested locally with scripted model responses, not live inference.

The Pages workflow extracts the static `site/` directory from the reviewed source archive; all source code and tests are in the ZIP. Public links are configured for this repository.

A student can identify useful equipment, study spaces and open learning resources in a single request, then check time, cost and accessibility constraints. Three independently discoverable agent sites expose public read-only catalog tools. The coordinator delegates planning to a separate feasibility agent and validates candidate IDs against deterministic business rules.

## Important distinction
- **Local Resource Planner:** a real deterministic combination solver; no LLM, credentials, network calls, payments, reservation or live university inventory. The equipment and space catalogs are illustrative. Learning links are public; durations are suggested blocks. Saved plans stay in localStorage.
- **Live Agent Studio:** runs the official browser agent runtime, using a visitor-selected model provider. The reference runtime asks before cross-origin contact; agents make read-only requests, then the coordinator checks the chosen plan. No real provider key is shipped. Own key or competition credits are needed for live AI; model calls may cost money.
- This is a review build, not yet a public deployed or submitted entry. The competition's published rules require public HTTPS, working live behavior, public YouTube demo under two minutes with entrant explanation, screenshots, and conformance. No claims of a real live LLM test unless separately verified.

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
The original agent data, planner, local storage, and peer runtime were preserved. A rotating perspective-projected 3D wire globe, moving data particles, clickable floating resource cards, animated gradient, counters, scroll reveals, responsive tilt, timeline entry and constraint-solver progress bars run natively in the browser with no external libraries. Motion pauses when the page is hidden, the graph is offscreen, or the visitor switches Motion off. The system's reduced-motion preference is honored unless the visitor opts in. The canvas is a **network illustration**, not a record of live agent traffic. The local progress animation visualizes the deterministic solver's actual results; never describe it as a real model call.

The first page has an **Ask AI** button and the official runtime's chat and key fields carry `data-agent-check` marks to improve judge accessibility. `npm run build` preserves these marks. The official conformance checker could not run on the cloud machine due to a Node OS networking permission error; it still must be run on a supported computer and final HTTPS site. Local cross-origin browser scripted tests are not the official Stage 1 gate or live model test.

Generate the offline animation preview with `node tools/preview.mjs` and open the generated HTML in Chrome. `python tests/motion-test.py` checks changing actual canvas pixels and node transforms, motion pause/resume, mobile fit, reduced motion, scroll reveals, local planning, clickable provider cards, and no remote requests.

## v3 Command Center
- 10 functional workspaces and a 24-resource catalog (15 explicitly illustrative campus resources, 9 public learning resources).
- Compare Lab enumerates constraint-valid resource combinations exactly, supports four ranking modes, compares two choices and exports an analysis JSON. IDs passed from a peer search are enforced by the comparison action.
- Recovery Lab simulates an unavailable resource or changed **total** time/budget. Completed resources and their costs/durations remain protected. The algorithm finds a feasible alternative or clearly reports an impossible scenario, and identifies retained, removed and added resources. It labels partial coverage.
- Session Studio saves a private checklist, progress and actual user-marked completed steps, reuses recovery, provides a real local focus timer, and exports a calendar file; nothing is actually reserved or added to a calendar automatically.
- Favorites persist locally and can constrain preference ranking. The original offline planner, animated globe and live Open Agentic Web browser runtime remain.
- Two new read-only, grounded website actions (compare_plans, recover_plan) registered in the official runtime and bridge. No live LLM calls were made; the browser integration tests deliberately intercept model replies and run the actual tools/peer manifests/bridges.
- New resource link sources: official Python tutorial https://docs.python.org/3/tutorial/index.html, MIT OpenCourseWare https://ocw.mit.edu/, University of Colorado PhET https://phet.colorado.edu/en/simulations/browse, and GitHub Learn https://learn.github.com/ (skills.github.com redirect). Learning links may need internet; some exercises may require an account. Durations are suggested blocks, not course completion times.
- Build `node tools/preview.mjs` for the standalone animated preview. Run `npm test`, `python tests/v3-browser-test.py`, `python tests/motion-test.py` and local server + `python tests/live-runtime-test.py` for regression checks.
