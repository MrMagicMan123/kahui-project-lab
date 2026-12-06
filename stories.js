// Architecture notes describe the original work or the explicitly named concept.
// The separate browser interaction uses fictional records.
const caseStudies = {
  kai: {
    context: 'House+ · March 2026–present',
    brief: 'Guests ask the same question in different ways across WhatsApp and web chat. I built a staff dashboard that brings messages, approved answers and handovers into one working view.',
    path: [
      ['Receive a message', 'Meta delivers WhatsApp events to the backend. The receiver checks the webhook signature and recognises repeated message IDs before processing. Web chat supplies its own session context.'],
      ['Retrieve the evidence', 'The service groups related messages and searches an approved bilingual context library. Keyword-ranked passages and recent conversation history ground the reply.'],
      ['Decide and account', 'A preset can answer a routine enquiry. When a model call is needed, SQLite reserves usage against per-chat, daily and monthly limits. The system records calls and token usage for cost review.'],
      ['Deliver or hand over', 'The inbox keeps delivery events and staff notes distinct from guest replies. Staff can take over when evidence is insufficient or the usage limit is reached.']
    ], tryIt: 'Ask about passes, inspect API usage, then set the limit to zero and ask again. Follow the handover in the inbox.', related: ['eval','creators','guide']
  },
  eval: {
    context: 'Independent portfolio experiment',
    brief: 'I turned a problem from guest messaging into a repeatable evaluation. A reply can quote the right facts and still fail if it only answers one part of the question.',
    path: [
      ['Define the fixture', 'A fictional question, source material and expected behaviour make the case repeatable without customer transcripts.'],
      ['Compare the reply', 'Run a candidate response against the case. Examine factual support and whether the response completes the requested task.'],
      ['Inspect the failure', 'Switch to the faulty reply and inspect the verdict. The same fixture can be rerun after a change to see whether the failure returns.']
    ],tryIt:'Compare the passing reply with the fault example. Identify the part of the guest request that the faulty reply missed.', related:['kai']
  },
  office: {
    context:'Confidential project · June 2026–present · Interactive prototype',
    brief:'A marketing team needs to see what a batch of work will cost and check its direction before generating every deliverable. I designed the agent office, its human review stages and its Bread credit estimates.',
    path:[
      ['Scope the brief','The operator chooses a workflow, quantity and quality level. The office organises AI employees by department and gives each task a conversation and a deliverable.'],
      ['Quote in Bread','The quote translates estimated model tokens, search and tool costs into work credits. Batch size and quality affect the estimate. Bread represents proposed work, with simulated execution and settlement in this prototype.'],
      ['Review a sample','Generate a sample for a human reviewer. A revision sends the sample back through the workflow. Approval releases the remaining batch.'],
      ['Track completion','The operator can follow the task from brief to approved output. The review checkpoint catches an unsuitable direction before a whole batch consumes its budget.']
    ],tryIt:'Quote two batch sizes, request a revision, then approve the replacement sample. Watch when the workflow is allowed to continue.',related:['wallet','workspace']
  },
  creators:{
    context:'House+ · March 2026–present',
    brief:'I built a directory of partnered content creators so marketing staff could shortlist relevant partners and prepare invitations in the same workflow.',
    path:[
      ['Organise partner records','Import structured creator records and associate profile evidence with each partner. A shared library gives staff a consistent starting point for discovery.'],
      ['Filter for a campaign','Audience and content filters narrow the list. Staff can inspect the evidence before choosing whom to contact.'],
      ['Prepare outreach','The selected partner and campaign context feed a personalised invitation. Instagram API replies depend on conversation eligibility. The public example prepares a fictional invitation locally.']
    ],tryIt:'Choose Travel, select a matching partner and inspect the invitation. Change the filter to see which partners qualify.',related:['kai','vendors']
  },
  analyst:{
    context:'Confidential trading company · October 2025–June 2026',
    brief:'I built a research application that lets six analyst roles examine the same MT5 snapshot. The design keeps chart evidence, permission to run a paid review and the resulting report tied to one request.',
    path:[
      ['Pair the desktop connector','A signed-in user pairs the desktop application with a short-lived, single-use code. The backend issues a scoped, revocable token. The connector reads MT5 data for analysis.'],
      ['Freeze the evidence','Capture candles across five native timeframes with bid, ask, symbol and broker metadata. Each role works from the same point-in-time inputs so later price changes cannot silently change the question.'],
      ['Authorise the review','A PHP service backed by SQL resolves the account and analyst entitlement and checks the available credit budget. Model credentials stay on the backend.'],
      ['Run six roles in seven stages','Specialists review chart evidence, sourced news and risk. A technical response to the risk challenge adds a stage before synthesis. Timeouts and output limits bound individual calls.'],
      ['Store and account','The backend associates the report with its owner and records usage against the request. A user retrieving report history must pass the ownership check.']
    ],tryIt:'Compare a normal synthetic snapshot with Thin sample. Inspect why the review withholds a conclusion when the evidence changes.',related:['access','wallet','audit']
  },
  wallet:{
    context:'Confidential trading company · October 2025–June 2026',
    brief:'A six-role review can trigger several paid API calls. I built the credit and usage flow so a top-up, a retry and a failed review each have a traceable effect on the account.',
    path:[
      ['Verify a top-up','The payment path checks the signed provider event, order reference, amount and currency before crediting an account. Repeat notifications are checked against the existing event.'],
      ['Reserve the review budget','Associate a reservation with the account and a unique review request before calling a model. A duplicate request refers back to the original operation.'],
      ['Meter model traffic','Record model usage, token counts and estimated cost as stages run. Credits are the user-facing unit. Token and cost records explain the underlying API consumption.'],
      ['Settle or refund','Successful processing settles the reservation. A failed review can produce a uniquely referenced refund. An uncertain provider response requires reconciliation before incurring a second charge.']
    ],tryIt:'Reserve twice with one request ID and inspect the balance. Refund twice, then try a fresh ID. The local ledger demonstrates replay behaviour.',related:['analyst','access','office']
  },
  access:{
    context:'Confidential trading company · October 2025–June 2026',
    brief:'Website login, an EA licence and a paid analyst review answer different permission questions. I implemented checks at the account, backend and connector boundaries so a successful login alone cannot unlock every action.',
    path:[
      ['Identify the account','The website handles verified email, hashed passwords and protected sessions. State-changing account requests include checks against forged submissions.'],
      ['Bind the licence','The backend checks the signed-in owner and eligible licence against the trading account and broker server. The activation credential and short-lived signed access token serve distinct purposes.'],
      ['Recheck at the client','The desktop connector protects its token using Windows DPAPI and periodically rechecks access. Temporary failures trigger increasing retry intervals. Revocation, suspension and unbinding affect continued access.'],
      ['Handle a connection failure','The desktop policy uses staggered hourly checks and a limited local-reading window of up to 24 hours from the last successful verification. Offline paid reviews remain unavailable. EA activation and refresh are a separate integration.'],
      ['Check the requested action','An analyst request still needs its own entitlement and wallet reservation. A historical report also requires an ownership match.']
    ],tryIt:'Try activation as the wrong owner, activate as the matching owner, then revoke and verify again. The browser demo illustrates these decisions using fictional records.',related:['analyst','wallet','audit']
  },
  audit:{
    context:'Confidential trading project · MetaTrader 5',
    brief:'I built an MQL5 Expert Advisor that supports manual operation and configurable automated strategies. This case study focuses on how an order moves from an intended action to a checked execution record.',
    path:[
      ['Establish access','The EA connects to the licensing service for activation and refresh. Licence eligibility and broker trading conditions are separate checks in the execution path.'],
      ['Prepare an intended order','A manual action or configured strategy produces trade parameters. The execution layer reads broker and account constraints, including minimum volume, available margin and allowed order distances.'],
      ['Validate the position','Position checks account for netting and hedging behaviour. An instruction that fails the constraints should stop before broker submission.'],
      ['Reconcile the result','Persist execution state and pause when an order outcome is uncertain. This avoids treating an ambiguous result as permission to resubmit.']
    ],tryIt:'Enter a volume below the fictional broker minimum and inspect the rejection. Then test an eligible volume against the margin limit. All orders in the public sample are simulated.',related:['access','analyst']
  },
  workspace:{
    context:'Employee AI desk · Design concept',
    brief:'I designed a staff workspace around a familiar question: which internal document can I use for this task? The proposed desk connects reusable workflows with the permissions employees already have.',
    path:[
      ['Carry the staff identity','Sign-in supplies a user and team context. The demo lets a reviewer switch between fictional team identities to inspect the boundary.'],
      ['Search permitted knowledge','The design connects a staff-facing search interface to Microsoft 365 and SharePoint content. Results should reflect source permissions at retrieval time.'],
      ['Propose a change','The assistant can suggest how to organise a document. A reviewer sees the proposal before any shared file changes.']
    ],tryIt:'Search for an invoice under two different teams and queue a proposal from an accessible result.',related:['office','kai']
  },
  wellness:{
    context:'House+ · Membership and wearable integration concept',
    brief:'I explored how a replacement for an existing operations system could use membership and service history to suggest a relevant wellness visit. Optional wristband readings are a proposed additional input.',
    path:[
      ['Start with the member','The proposed frontend connects a member profile with service and purchase history. This gives the recommendation a basis in what the member already uses.'],
      ['Check consent','A future device integration would need a member-to-device link, explicit consent and a way to withdraw it. The prototype illustrates the choice with a fictional activity reading.'],
      ['Explain the suggestion','The member sees which preferences or readings informed the suggestion. The live House+ guest guide is a separate delivered project and provides the venue design context below.']
    ],tryIt:'Generate a plan with consent off, then turn it on and compare the evidence used.',related:['guide','workspace']
  },
  web:{
    context:'Webbro · Client web development from 2020',
    brief:'I built custom and WordPress sites for clients and handled hosting. The public sample illustrates a recurring handover problem: letting someone preview a content change before it reaches visitors.',
    path:[
      ['Gather the content','Turn client requirements into pages, navigation and editable content. The site structure needs to make sense to both the visitor and the person maintaining it.'],
      ['Stage the change','Edit a draft and preview how the visitor-facing page will read. The sample holds a draft separately from its published version.'],
      ['Publish deliberately','Publishing makes the reviewed version visible. The browser demo simulates the handoff locally.']
    ],tryIt:'Change the title, preview it and compare the public title before and after publishing.',related:['guide','shop']
  },
  shop:{
    context:'EMERGE Esports · Web3 and commerce · 2023–2025',
    brief:'My work spanned Webflow frontends, e-commerce operations, payment solutions and Solidity smart contracts. This sample puts checkout and digital ownership side by side so the handoff is visible.',
    path:[
      ['Select a product','The storefront presents an item and starts a purchase. The public sample uses a fictional digital pass.'],
      ['Record a purchase','A simulated checkout records the purchase and identifies its recipient. Real payment and chain integrations are outside this sample.'],
      ['Inspect ownership','The resulting test record links the pass to its holder. Interviewers can inspect this relationship without connecting a wallet or spending money.']
    ],tryIt:'Complete a test purchase and inspect the holder recorded for the pass.',related:['vendors','art']
  },
  vendors:{
    context:'EMERGE Esports · Creator platform work · 2023–2025',
    brief:'I worked on a web application connecting creators and vendors. A useful handoff occurs when a creator’s pitch becomes something the vendor can review and act on.',
    path:[
      ['Create a proposal','A creator describes an offer against a brief. The proposal gives both parties a concrete item to discuss.'],
      ['Review as the vendor','The vendor sees the submitted proposal and decides whether to accept it. Role-specific views make the next action clear.'],
      ['Track the decision','The proposal carries its status forward, allowing both sides to refer to the same decision. The sample stores this state for the browser session.']
    ],tryIt:'Submit a pitch and accept it from the vendor view. Follow the status of that same proposal.',related:['creators','shop']
  },
  art:{
    context:'Earlier Web3 creative tooling · Portfolio reconstruction',
    brief:'I built a custom image-layering tool that generated 10,000 unique NFT designs. This portfolio demo illustrates repeatable composition using newly drawn shapes.',
    path:[
      ['Prepare the layers','The original project combined artwork layers into collection variants. The work was in the generation tool as well as the resulting designs.'],
      ['Reproduce a variation','In this reconstruction a seed determines the visual choices. Reusing that seed reproduces the same picture, which makes variations easy to compare.'],
      ['Export the result','The browser draws the composition on a canvas and exports the image. The original collection artwork stays private.']
    ],tryIt:'Change the seed, generate a variation, then restore the original seed. Compare the output and export a sample.',related:['shop']
  },
  guide:{
    context:'House+ · Delivered guest-facing web application',
    brief:'I designed and built a mobile venue guide and modelled the facilities in 3D. A guest can recognise a room on the map, select it and confirm the destination against a real photograph.',
    path:[
      ['Model the venue','I translated floor-plan geometry into Three.js walls, rooms, furniture and fixtures. Selectable areas connect the spatial model to a named destination.'],
      ['Connect a room to content','A selected area opens a description and photographs. Touch controls and five language options support guests using the guide on their phones.'],
      ['Publish venue updates','A protected editor separates draft previews from published content. Cloudflare Workers serve the backend, D1 stores structured content and R2 stores images. Ownership and version checks protect edits.']
    ],tryIt:'Explore the fictional map here, then open the live House+ guide to compare its model, real photos and area details.',related:['wellness','kai','web']
  }
};

function renderStudy(id) {
  const story = caseStudies[id];
  const steps = story.path.map(([title, detail], i) =>
    '<li><span class="step-number">' + String(i + 1).padStart(2,'0') + '</span><div><h3>' + esc(title) + '</h3><p>' + esc(detail) + '</p></div></li>').join('');
  const connections = story.related.map(key => {
    const project = projects.find(item => item[0] === key);
    return '<a href="#'+key+'">'+esc(project[1])+' <span aria-hidden="true" class="line-arrow next"></span></a>';
  }).join('');
  const tradingMap = ['analyst','access','wallet','audit'].includes(id) ? '<aside class="trade-map"><h3>How the trading systems connect</h3><ul><li><b>Account <span aria-hidden="true" class="line-arrow next"></span> licence service <span aria-hidden="true" class="line-arrow next"></span> EA</b><br>The server checks ownership and the trading-account binding. The EA uses the licence decision before its own broker checks.</li><li><b>MT5 <span aria-hidden="true" class="line-arrow next"></span> desktop connector <span aria-hidden="true" class="line-arrow next"></span> analyst service</b><br>The connector sends a read-only snapshot with a scoped credential. The server checks analyst access.</li><li><b>Analyst service <span aria-hidden="true" class="line-arrow next"></span> wallet <span aria-hidden="true" class="line-arrow next"></span> model APIs <span aria-hidden="true" class="line-arrow next"></span> report</b><br>A request ID links the reservation, metered calls and settlement. The account ID links the report to its owner.</li><li><b>Payment provider <span aria-hidden="true" class="line-arrow next"></span> verified event <span aria-hidden="true" class="line-arrow next"></span> wallet</b><br>A verified top-up funds future reviews. Funding the wallet and granting an EA licence are separate operations.</li></ul></aside>' : '';
  const images = ['guide','wellness'].includes(id) ? '<h3>Inside the delivered House+ guest guide</h3><div class="venue-images"><figure><img src="previews/house-model.webp" alt="House+ facility model"><figcaption>Venue geometry and fixtures from the 3D model.</figcaption></figure><figure><img src="previews/house-guest.webp" alt="Fruit bar selected on the guest map with its photo and area details"><figcaption>Guest view showing the selected fruit bar, description and on-site photo.</figcaption></figure></div><a href="https://guide.houseplus.sg" target="_blank" rel="noopener noreferrer">Open the live House+ guest guide <span aria-hidden="true" class="line-arrow out"></span></a>' : '';
  return '<section id="study" class="study" tabindex="-1"><small>'+esc(story.context)+'</small><h2>System workflow</h2><ol class="system-path">'+steps+'</ol>'+renderRecords(id)+tradingMap+images+'<footer class="project-footer"><h3>Connected projects</h3><nav class="study-links" aria-label="Connected projects">'+connections+'</nav></footer></section>';
}




