// Public teaching models. Each row describes a directed relationship and its purpose.
// Field names are illustrative. No production schema or connection strings are used.
const relationshipMaps = {
  trading: [
    ['Account.id','Licence.account_id','owns','The licence service checks the signed-in owner before it evaluates the trading account binding.'],
    ['Licence.id','Broker binding.licence_id','is bound to','The broker server and trading account identify where the EA may activate. Refresh checks the current binding.'],
    ['Account.id','Connector token.account_id','pairs with','The desktop pairs once and presents a scoped credential on subsequent research requests.'],
    ['Account.id','Analyst entitlement.account_id','grants access','The backend verifies permission to request analysis independently of EA activation.'],
    ['Account.id','Top-up.account_id','funds','A verified payment event adds credit to its owner. The payment reference helps identify repeated notifications.'],
    ['Account.id','Review.account_id','requests','A research request belongs to the signed-in account. The service checks access and reserves its budget.'],
    ['Review.id','Snapshot.review_id','freezes evidence','The connector supplies a fixed chart snapshot so all analyst stages use the same observations.'],
    ['Review.id','Usage event.review_id','meters calls','Each model stage contributes token and estimated cost records. Multiple usage events can belong to one review.'],
    ['Review.id','Ledger entry.review_id','reconciles credits','The review reference connects a reservation to settlement or refund. Repeat processing must preserve the balance.'],
    ['Review.id','Report.review_id','produces','Report retrieval resolves the owning review and account before returning its contents.'],
    ['Broker binding.id','EA order audit.binding_id','scopes execution','This conceptual link shows the EA execution branch. Local broker checks and order reconciliation take place separately from the analyst wallet.']
  ],
  kai:[
    ['Conversation.id','Message.conversation_id','groups','Incoming messages, staff replies and delivery events share a conversation context.'],
    ['Message.id','Reply attempt.message_id','triggers','A request identifier helps prevent repeated webhook delivery from causing duplicate work.'],
    ['Knowledge item.id','Retrieved passage.item_id','grounds replies','The context library supplies approved facts for an answer.'],
    ['Reply attempt.id','Usage event.attempt_id','meters','The usage record explains which attempt consumed a call and how much token traffic it generated.']
  ],
  eval:[
    ['Test case.id','Expected fact.case_id','defines','A fixture describes what a complete reply should cover.'],
    ['Test case.id','Candidate reply.case_id','exercises','The same question can be evaluated against different candidate responses.'],
    ['Candidate reply.id','Check result.reply_id','scores','Check results identify the criterion behind a pass or failure.']
  ],
  office:[
    ['Brief.id','Bread quote.brief_id','estimates','Scope, quality and batch size determine the simulated cost estimate.'],
    ['Brief.id','Agent task.brief_id','assigns','The brief provides a shared objective for the tasks in a workflow.'],
    ['Agent task.id','Sample.task_id','produces','A sample gives a human reviewer something concrete to assess before the batch continues.'],
    ['Sample.id','Review decision.sample_id','gates the batch','Approval releases the remaining work. A revision returns the sample for another pass.']
  ],
  creators:[
    ['Creator.id','Profile evidence.creator_id','supports selection','The partner record links to evidence used to assess audience fit.'],
    ['Creator.id','Invitation.creator_id','addresses','Each prepared invitation refers to the selected partner.'],
    ['Campaign.id','Invitation.campaign_id','sets context','Campaign information supplies the purpose of each invitation.']
  ],
  workspace:[
    ['Team.id','Membership.team_id','scopes search','Membership determines the team context used in the concept.'],
    ['Team.id','Document scope.team_id','limits visibility','The search should return only documents the employee can access.'],
    ['Document.id','Change proposal.document_id','targets','A proposal identifies the document a staff reviewer would change.']
  ],
  wellness:[
    ['Member.id','Visit.member_id','records history','Service history would inform the member’s next suggested visit.'],
    ['Member.id','Consent.member_id','controls use','The proposed integration would check consent before using wearable data.'],
    ['Member.id','Activity sample.member_id','personalises','A linked device would supply optional readings for the member’s suggestion.']
  ],
  web:[
    ['Site.id','Page.site_id','contains','A client site groups its editable pages.'],
    ['Page.id','Draft.page_id','stages edits','The editor can preview a pending change before publishing.'],
    ['Page.id','Published version.page_id','serves visitors','The public view displays the reviewed version of a page.']
  ],
  shop:[
    ['Product.id','Order line.product_id','identifies purchase','The selected item determines the digital pass in the sample checkout.'],
    ['Order.id','Pass.order_id','issues','The test purchase produces an inspectable pass record.'],
    ['Holder.id','Pass.holder_id','assigns ownership','The holder reference identifies who owns that pass.']
  ],
  vendors:[
    ['Vendor.id','Brief.vendor_id','opens a brief','The vendor sets the opportunity a creator can respond to.'],
    ['Brief.id','Proposal.brief_id','receives offers','A proposal stays linked to the opportunity it addresses.'],
    ['Creator.id','Proposal.creator_id','identifies author','The same proposal carries the creator identity and the vendor’s decision.']
  ],
  art:[
    ['Seed.value','Composition.seed','reproduces','The demo uses the seed to recreate a result. These are in-memory objects.'],
    ['Composition.id','Layer choice.composition_id','combines','A composition brings visual choices together in a single canvas.'],
    ['Composition.id','Export.composition_id','renders','The browser exports the finished image. This sample requires no database.']
  ],
  guide:[
    ['Venue.id','Area.venue_id','contains','A selected region of the 3D model identifies a venue area.'],
    ['Area.id','Area text.area_id','localises','The area and selected language determine the description shown to the guest.'],
    ['Area.id','Photo reference.area_id','illustrates','Content records reference images stored separately in object storage.'],
    ['Area.id','Content revision.area_id','publishes','The protected editor stages content before the guest guide serves the published version.']
  ]
};
const tradingEntry = {access:0, analyst:6, wallet:8, audit:10};
function renderRecords(id) {
  const shared = Object.hasOwn(tradingEntry,id);
  const rows = relationshipMaps[shared ? 'trading' : id];
  const title = shared ? 'Trading platform data map' : 'Data relationship map';
  const options = rows.map(([from,to,verb],index) => {
    const node = field => {
      const [name,key] = field.split('.');
      return '<span class="record-node"><strong>'+esc(name)+'</strong><code>'+esc(key)+'</code></span>';
    };
    return '<button class="record-edge" type="button" data-edge="'+index+'" aria-controls="record-detail">'+node(from)+'<span class="relation"><span>'+esc(verb)+'</span></span>'+node(to)+'</button>';
  }).join('');
  return '<section class="records"><h2>'+title+'</h2><p>Illustrative records and linking fields. Select a connection to trace its purpose.</p><div class="record-layout"><div class="edge-list" aria-label="Record relationships">'+options+'</div><aside id="record-detail" aria-live="polite"></aside></div></section>';
}
function bindRecords(id) {
  const rows = relationshipMaps[Object.hasOwn(tradingEntry,id) ? 'trading' : id];
  const buttons = [...document.querySelectorAll('.record-edge')];
  function select(index) {
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',String(i===index)));
    const [from,to,verb,detail] = rows[index];
    document.getElementById('record-detail').innerHTML='<small>Selected connection</small><h3>'+esc(from.split('.')[0])+' <span aria-hidden="true" class="line-arrow next"></span> '+esc(to.split('.')[0])+'</h3><p>'+esc(detail)+'</p><code>'+esc(from)+'</code><span class="detail-link">'+esc(verb)+' <span aria-hidden="true" class="line-arrow down"></span></span><code>'+esc(to)+'</code>';
  }
  buttons.forEach((button,i)=>button.onclick=()=>select(i));
  select(tradingEntry[id] ?? 0);
}

