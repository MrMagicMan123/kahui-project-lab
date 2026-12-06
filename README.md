# Kahui Chu · Project Lab

Open **index.html** in a modern browser. Select a project and use the controls. State is kept in memory while navigating; Reset demo clears the selected project. Refresh starts a new session. No packages, model keys or backend are required.

These fifteen independently implemented portfolio samples use fictional data. They demonstrate the interactions in the original projects, including failure paths, without running those production systems. The employee workspace and wellness sample illustrate concepts. The venue guide includes an explicit link to the live customer-facing web app. All other demos run offline.

## Try the three featured workflows

- **KAI dashboard:** Open Guest chat, compare passes, then inspect API usage. Set the limit to zero and compare again to trigger staff handover. Select Web chat in the inbox to reply as staff.
- **Multi-agent office:** Change the batch size and quality, request a sample, return it for revisions, then approve. All credits and agent outputs are simulated.
- **Credit ledger:** Reserve three credits under a request ID, retry it, then refund twice. Repeated requests leave the wallet balance unchanged.

## Browser checks

Run `node browser-check.mjs` with Node 22+ and a local Chrome installation. Set the CHROME_PATH environment variable if the executable is not detected. Checks open an isolated temporary Chrome profile, use local files and cover a primary interaction in each demo plus gallery navigation and mobile overflow.

No production code, client databases, credentials, private media or trading rules are included. The simulated licence and document permissions are teaching examples that run in the browser. Demo balances, purchases, orders and messages do not leave the browser.

## Project case studies

Open any project and select **Explore the system map**. Each map describes the original build or labelled concept, explains the data handoffs, and suggests a fictional scenario to try. The four trading pages also share a cross-system map showing account verification, EA access, research requests, payments and wallet settlement. The House+ guide and wellness pages include two approved venue visuals from the delivered guest guide.

GitHub Actions runs the browser checks on pushes and pull requests. The public samples run locally without credentials.
