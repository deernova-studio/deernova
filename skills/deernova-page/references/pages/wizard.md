# Forms & Multi-Step Wizards

Create a resource or submit an application: new project, team setup, expense claim. Keep short forms on one page; split large forms with natural groupings into steps. Field layout and validation follow [form](../../../deernova-style/references/components/form.md); this page covers step flow, drafts, review, and exit.

## Sections

| Section | Contents | Required |
| --- | --- | --- |
| Toolbar | Close, title ("New Project"), draft state ("Draft saved") | Yes |
| Steps | Left rail of named steps; completed checked and clickable, current highlighted | 3+ steps |
| Step body | Title, one-line scope prompt, fields centered at `form-max` | Yes |
| Sticky footer | "Back" left, "Next" right; final button names outcome ("Create Project") | Yes |
| Review | Final step listing prior answers with per-group "Edit" links | 4+ steps |
| Preview | Optional right pane updating live as fields change | No |

- **Keep under ~10 independent fields on one page**; cap wizards at 5 topic-named steps ("Basics", "Members", "Permissions", "Review") with no percentage bars.
- **Completed steps are clickable anytime**; upcoming steps stay visible but disabled until reached. Pre-fill smart defaults and tuck rare fields under "More options".
- **Validate the whole step on "Next"** (format-only on blur), focus first invalid field, and name the outcome on the final CTA.
- **Auto-save every edit and never block close** ("Discard changes?" dialogs forbidden); reopen saved drafts at the last step.

## Web

```css
.dn-wizard { display: grid; grid-template-columns: var(--sidebar-width-min) minmax(0, 1fr); flex: 1; min-height: 0; }
.dn-wizard-steps { display: flex; flex-direction: column; gap: var(--row-gap); margin: 0; padding: var(--space-6) var(--space-3); border-right: var(--stroke-line) solid var(--line); list-style: none; }
.dn-wizard-steps > li > :is(a, span) { display: flex; align-items: center; gap: var(--space-2); min-height: var(--row-height); padding: 0 var(--row-padding-x); border-radius: var(--row-radius); color: var(--ink-tertiary); font: var(--type-callout); text-decoration: none; }
.dn-wizard-steps > .is-done > a { color: var(--ink-secondary); }
.dn-wizard-steps > .is-done > a:hover { background: var(--fill-hover); color: var(--ink); }
.dn-wizard-steps > [aria-current="step"] > span { background: var(--fill-selected); color: var(--ink); font-weight: var(--weight-medium); }
.dn-wizard-num { display: grid; place-items: center; flex: none; width: 20px; height: 20px; border: var(--stroke-line) solid var(--line-control); border-radius: var(--radius-full); font: var(--weight-medium) var(--type-caption-size)/1 var(--font-sans); font-variant-numeric: proportional-nums; }
.dn-wizard-num > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.is-done .dn-wizard-num { border-color: var(--accent); background: var(--accent); color: var(--on-accent); }
[aria-current="step"] .dn-wizard-num { border-color: var(--ink); color: var(--ink); }
.dn-wizard-main { display: flex; flex-direction: column; min-width: 0; min-height: 0; }
.dn-wizard-body { flex: 1; min-height: 0; overflow-y: auto; padding: var(--space-6) max(var(--page-margin), calc((100% - var(--form-max)) / 2)) var(--space-8); }
.dn-wizard-title { margin: 0 0 var(--space-1); font: var(--type-title); }
.dn-wizard-lede { margin: 0 0 var(--space-6); color: var(--ink-secondary); font: var(--type-callout); }
.dn-wizard-foot { padding: var(--space-3) max(var(--page-margin), calc((100% - var(--form-max)) / 2)); border-top: var(--stroke-line) solid var(--line); background: var(--canvas); }
.dn-wizard-foot > div { display: flex; align-items: center; gap: var(--space-2); }
.dn-wizard-foot .is-primary { margin-left: auto; }
.dn-wizard-invite { display: flex; gap: var(--space-2); }
.dn-wizard-invite > .dn-input { flex: 1; min-width: 0; }
.dn-wizard-invite > .dn-button { height: var(--field-height); }
.dn-people { display: grid; margin: 0; padding: 0; list-style: none; }
.dn-people > li { display: grid; grid-template-columns: auto minmax(0, 1fr) 128px auto; align-items: center; gap: var(--space-3); min-height: calc(var(--row-height) + var(--space-4)); border-bottom: var(--stroke-line) solid var(--line); }
.dn-people .dn-item-detail { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dn-people-role { grid-column: 3 / -1; justify-self: end; padding-right: var(--space-2); color: var(--ink-tertiary); font: var(--type-callout); }
.dn-wizard-save { padding-inline: var(--space-2); color: var(--ink-tertiary); font: var(--type-footnote); white-space: nowrap; }
.dn-wizard-progress { display: none; margin-bottom: var(--space-1); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-recap { display: grid; gap: var(--space-5); }
.dn-recap > section { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: var(--space-2) var(--space-4); padding-bottom: var(--space-5); border-bottom: var(--stroke-line) solid var(--line); }
.dn-recap h4 { margin: 0; font: var(--type-headline); }
.dn-recap .dn-props { grid-column: 1 / -1; grid-template-columns: 5em minmax(0, 1fr); }
.dn-recap .dn-props dd { padding-inline: 0; }
@media (hover: hover) { .dn-recap .dn-props dd:hover { background: none; } }
/* Narrow: hide step rail, show "Step 2 of 4" above title, move member role select below name */
@media (max-width: 760px) {
  .dn-wizard { grid-template-columns: minmax(0, 1fr); }
  .dn-wizard-steps { display: none; }
  .dn-wizard-progress { display: block; }
  .dn-people > li { grid-template-columns: auto minmax(0, 1fr) auto; row-gap: var(--space-1); padding-block: var(--space-3); }
  .dn-people > li > .dn-avatar { grid-row: 1 / span 2; align-self: start; }
  .dn-people > li > .dn-select { grid-column: 2; grid-row: 2; justify-self: start; }
  .dn-people-role { grid-column: 3; grid-row: 1; }
  .dn-people > li > .dn-select { width: 128px; }
  .dn-people-role { padding-right: 0; }
  .dn-people > li > .dn-icon-button { grid-column: 3; grid-row: 1; }
}
```

Step 2 ("Members"):

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <button class="dn-icon-button" type="button" aria-label="Close"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
      <h2 class="dn-toolbar-title"><span>New Project</span></h2>
      <div class="dn-toolbar-actions"><span class="dn-wizard-save">Draft saved</span></div>
    </header>
    <div class="dn-wizard">
      <ol class="dn-wizard-steps" aria-label="Steps">
        <li class="is-done"><a href="#"><span class="dn-wizard-num"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg></span>Basics</a></li>
        <li aria-current="step"><span><span class="dn-wizard-num">2</span>Members</span></li>
        <li><span><span class="dn-wizard-num">3</span>Permissions</span></li>
        <li><span><span class="dn-wizard-num">4</span>Review</span></li>
      </ol>
      <div class="dn-wizard-main">
        <div class="dn-wizard-body">
          <h3 class="dn-wizard-title"><span class="dn-wizard-progress">Step 2 of 4</span>Members</h3>
          <p class="dn-wizard-lede">Choose who collaborates on "Release 2.0". You can add more people later.</p>
          <div class="dn-form">
            <div class="dn-field">
              <label class="dn-field-label" for="ex-wiz-invite">Invite</label>
              <div class="dn-wizard-invite"><input class="dn-input" id="ex-wiz-invite" type="email" placeholder="Emails, comma-separated" aria-describedby="ex-wiz-invite-help"><button class="dn-button" type="button">Add</button></div>
              <p class="dn-field-help" id="ex-wiz-invite-help">Invites expire in 7 days.</p>
            </div>
            <ul class="dn-people" aria-label="Added members">
              <li><span class="dn-avatar is-lg" aria-hidden="true">M</span><span class="dn-item-text"><span class="dn-item-title">Maya Lin (You)</span><span class="dn-item-detail">maya@example.com</span></span><span class="dn-people-role">Owner</span></li>
              <li><span class="dn-avatar is-lg" aria-hidden="true">A</span><span class="dn-item-text"><span class="dn-item-title">Alex Chen</span><span class="dn-item-detail">alex@example.com</span></span><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-wizard-1-options" aria-label="Alex Chen's role">Can edit</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-wizard-1-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can edit</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">View only</span></div></div></span><button class="dn-icon-button" type="button" aria-label="Remove Alex Chen"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></li>
            </ul>
            <fieldset class="dn-choice-group">
              <legend>Who can find this project</legend>
              <label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="ex-wiz-scope" checked></span><span class="dn-choice-text"><span class="dn-choice-label">Members only</span></span></label>
              <label class="dn-choice"><span class="dn-choice-box"><input type="radio" name="ex-wiz-scope"></span><span class="dn-choice-text"><span class="dn-choice-label">Anyone in team</span><span class="dn-choice-help">Non-members can see the name and request access.</span></span></label>
            </fieldset>
          </div>
        </div>
        <div class="dn-wizard-foot"><div><button class="dn-button is-plain" type="button">Back</button><button class="dn-button is-primary" type="button">Next</button></div></div>
      </div>
    </div>
  </div>
</div>
```

Final step (Review):

```html
<div class="dn-app ex-page is-tall">
  <div class="dn-app-main">
    <header class="dn-toolbar">
      <button class="dn-icon-button" type="button" aria-label="Close"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button>
      <h2 class="dn-toolbar-title"><span>New Project</span></h2>
      <div class="dn-toolbar-actions"><span class="dn-wizard-save">Draft saved</span></div>
    </header>
    <div class="dn-wizard">
      <ol class="dn-wizard-steps" aria-label="Steps">
        <li class="is-done"><a href="#"><span class="dn-wizard-num"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg></span>Basics</a></li>
        <li class="is-done"><a href="#"><span class="dn-wizard-num"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg></span>Members</a></li>
        <li class="is-done"><a href="#"><span class="dn-wizard-num"><svg class="dn-icon" aria-hidden="true"><use href="#dn-check"/></svg></span>Permissions</a></li>
        <li aria-current="step"><span><span class="dn-wizard-num">4</span>Review</span></li>
      </ol>
      <div class="dn-wizard-main">
        <div class="dn-wizard-body">
          <h3 class="dn-wizard-title"><span class="dn-wizard-progress">Step 4 of 4</span>Review</h3>
          <p class="dn-wizard-lede">Creating this project will send 1 invite.</p>
          <div class="dn-recap">
            <section><h4>Basics</h4><a class="dn-button is-plain is-sm" href="#">Edit</a><dl class="dn-props"><dt>Name</dt><dd>Release 2.0</dd><dt>Dates</dt><dd>Dec 7 – Jan 29, 2027</dd></dl></section>
            <section><h4>Members</h4><a class="dn-button is-plain is-sm" href="#">Edit</a><dl class="dn-props"><dt>People</dt><dd>Maya Lin, Alex Chen</dd><dt>Visibility</dt><dd>Members only</dd></dl></section>
            <section><h4>Permissions</h4><a class="dn-button is-plain is-sm" href="#">Edit</a><dl class="dn-props"><dt>Invites</dt><dd>Owners only</dd><dt>Share link</dt><dd>Off</dd></dl></section>
          </div>
        </div>
        <div class="dn-wizard-foot"><div><button class="dn-button is-plain" type="button">Back</button><button class="dn-button is-primary" type="button">Create Project</button></div></div>
      </div>
    </div>
  </div>
</div>
```

### Narrow Screens & Mobile

- Collapse left rail into `.dn-wizard-progress` ("Step 2 of 4") above title; pin sticky footer above keyboard; place "Edit" inline with each review heading.

## Mac App

Same sections, tokens, and copy as Web; only native shell differences below. Sizing: [macOS](../../../deernova-style/references/scenes/macos.md).

- Fixed-width window `sheet` with top step trail (`Basics › Members › Permissions › Review`); bottom-right default button (`Return`), "Back", and far-left "Cancel" (`Esc` saves draft and closes).

```swift
.sheet(isPresented: $creating) {
    NavigationStack(path: $steps) {
        BasicInfoStep(draft: $draft)
            .navigationDestination(for: Step.self) { step in StepView(step: step, draft: $draft) }
    }
    .frame(width: 520, height: 460)
    .safeAreaInset(edge: .top) { StepTrail(steps: Step.allCases, current: steps.last ?? .basics) }
    .toolbar {
        ToolbarItem(placement: .cancellationAction) { Button("Cancel", action: close) }
        ToolbarItem(placement: .confirmationAction) { Button(isLast ? "Create Project" : "Next", action: next).keyboardShortcut(.defaultAction) }
    }
}
```

```html
<div class="ex-mac is-settings">
  <div class="ex-mac-bar"><div class="ex-lights" aria-hidden="true"><i></i><i></i><i></i></div><span class="ex-mac-title">New Project</span></div>
  <p class="dn-wizard-trail"><span>Basics</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg><span aria-current="step">Members</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg><span>Permissions</span><svg class="dn-icon" aria-hidden="true"><use href="#dn-chevron-right"/></svg><span>Review</span></p>
  <div class="ex-mac-form">
    <div class="dn-field">
      <label class="dn-field-label" for="ex-mac-wiz-invite">Invite</label>
      <div class="dn-wizard-invite"><input class="dn-input" id="ex-mac-wiz-invite" type="email" placeholder="Emails, comma-separated"><button class="dn-button" type="button">Add</button></div>
    </div>
    <ul class="dn-people" aria-label="Added members">
      <li><span class="dn-avatar is-lg" aria-hidden="true">M</span><span class="dn-item-text"><span class="dn-item-title">Maya Lin (You)</span><span class="dn-item-detail">maya@example.com</span></span><span class="dn-people-role">Owner</span></li>
      <li><span class="dn-avatar is-lg" aria-hidden="true">A</span><span class="dn-item-text"><span class="dn-item-title">Alex Chen</span><span class="dn-item-detail">alex@example.com</span></span><span class="dn-select"><button type="button" role="combobox" aria-haspopup="listbox" aria-expanded="false" aria-controls="ex-wizard-3-options" aria-label="Alex Chen's role">Can edit</button><svg class="dn-icon dn-select-chevron" aria-hidden="true"><use href="#dn-chevron-down"/></svg><div class="dn-menu" id="ex-wizard-3-options" role="listbox" hidden><div class="dn-menu-item" role="option" aria-selected="true"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">Can edit</span></div><div class="dn-menu-item" role="option" aria-selected="false"><svg class="dn-icon dn-menu-check" aria-hidden="true"><use href="#dn-check"/></svg><span class="dn-menu-label">View only</span></div></div></span><button class="dn-icon-button" type="button" aria-label="Remove Alex Chen"><svg class="dn-icon" aria-hidden="true"><use href="#dn-close"/></svg></button></li>
    </ul>
    <div class="dn-form-actions"><button class="dn-button" type="button">Cancel</button><button class="dn-button" type="button">Back</button><button class="dn-button is-primary" type="button">Next</button></div>
  </div>
</div>
```

```css
.dn-wizard-trail { display: flex; align-items: center; justify-content: center; gap: var(--space-1); margin: 0; padding: 0 var(--space-4) var(--space-3); border-bottom: var(--stroke-line) solid var(--line); color: var(--ink-tertiary); font: var(--type-footnote); }
.dn-wizard-trail > .dn-icon { width: var(--icon-size-sm); height: var(--icon-size-sm); }
.dn-wizard-trail > [aria-current="step"] { color: var(--ink); font-weight: var(--weight-medium); }
.dn-form-actions > .dn-button.is-plain:first-child { margin-right: auto; }
```

## iPhone App

Same sections, tokens, and copy as Web; only native shell differences below. iPad uses Mac structure with touch sizing.

- Full-screen sheet pushing one step per `NavigationStack` screen; top-left Cancel, top-right Next/Create, "2 / 4" subtitle, grouped `Form`, swipe left to remove members.

```swift
NavigationStack(path: $steps) {
    BasicInfoStep(draft: $draft)
        .navigationDestination(for: Step.self) { step in
            StepView(step: step, draft: $draft).navigationTitle(step.title)
                .navigationSubtitle("\(step.number) / \(Step.allCases.count)")
                .toolbar { ToolbarItem(placement: .confirmationAction) { Button(step.isLast ? "Create" : "Next", action: next) } }
        }
        .toolbar { ToolbarItem(placement: .cancellationAction) { Button("Cancel", action: close) } }
}
```

```html
<div class="ex-device">
  <div class="ex-phone" data-density="touch">
    <div class="ex-phone-status" aria-hidden="true"><span>9:41</span><span>100%</span></div>
    <div class="ex-phone-body">
      <div class="ex-ios-nav"><button class="dn-icon-button" type="button" aria-label="Back"><svg class="dn-icon" aria-hidden="true"><use href="#dn-back"/></svg></button><span class="ex-ios-nav-title">Members<small class="dn-wizard-count">2 / 4</small></span><button class="dn-button is-plain is-sm" type="button">Next</button></div>
      <div class="dn-wizard-invite"><input class="dn-input" type="email" placeholder="Email" aria-label="Invite"><button class="dn-button" type="button">Add</button></div>
      <ul class="dn-list">
        <li class="dn-list-row">Maya Lin (You)<span class="dn-list-value">Owner</span></li>
        <li class="dn-list-row">Alex Chen<span class="dn-list-value">Can edit</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li>
      </ul>
      <section class="dn-list-section"><ul class="dn-list"><li class="dn-list-row">Visibility<span class="dn-list-value">Members only</span><svg class="dn-icon dn-chevron" aria-hidden="true"><use href="#dn-chevron-right"/></svg></li></ul><p class="dn-list-footer">Invites expire in 7 days.</p></section>
    </div>
  </div>
</div>
```

```css
.dn-wizard-count { display: block; color: var(--ink-tertiary); font: var(--type-caption); }
```

## States

| State | Presentation |
| --- | --- |
| Step errors on Next | Stay on step, show inline fix, focus first error, leave step unchecked |
| Earlier edit invalidates later step | Clear check on affected steps and append "Needs review" |
| Draft save failed | Swap "Draft saved" for `warning` "Couldn't save draft" + "Retry"; allow continuing |
| Resuming draft | Open saved step with "Resuming draft from Nov 18" + "Start over" |
| Submitting | Keep button width, show loader + "Creating…"; disable fields |
| Submit failed | Stay on Review with top [banner](../../../deernova-style/references/components/banner.md) jumping to invalid field |
| Submit succeeded | Enter created resource directly (no success modal); remove draft |

## Don'ts

- Splitting 3–4 fields into steps, or naming steps "Step 1" without topic labels.
- Adding percentage bars or cheerleading copy ("Almost there!").
- Turning fields red mid-typing, or marking required fields with asterisks alone.
- Blocking close with "Discard changes?", labeling CTAs "Finish" / "Submit", or showing celebratory dialogs.
