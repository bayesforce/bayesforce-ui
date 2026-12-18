<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import Ribbon from "../../src/lib/molecules/Ribbon.svelte";
  const { Story } = defineMeta({ title: "Molecules/Ribbon", component: Ribbon });
</script>
<script lang="ts">
  import type { RibbonTab } from "../../src/lib/molecules/Ribbon.svelte";
  import Icon from "../../src/lib/atoms/Icon.svelte";
  let last = $state("Ready to edit");
  let tabs: RibbonTab[] = [
    { id: "home", label: "Home", groups: [
      { id: "clipboard", label: "Clipboard", actions: [{ id: "paste", label: "Paste", icon: "Clipboard", shortcut: "Ctrl+V", variant: "primary" }, { id: "copy", label: "Copy", icon: "Copy", shortcut: "Ctrl+C" }] },
      { id: "history", label: "History", actions: [{ id: "undo", label: "Undo", icon: "Undo", variant: "quiet" }, { id: "redo", label: "Redo", icon: "Redo", variant: "quiet" }] },
      { id: "format", label: "Formatting", actions: [{ id: "bold", label: "Bold", icon: "Bold" }, { id: "italic", label: "Italic", icon: "Italic" }, { id: "left", label: "Align left", icon: "AlignLeft" }] },
    ] },
    { id: "review", label: "Review", disabled: true, groups: [] },
    { id: "insert", label: "Insert", groups: [
      { id: "media", label: "Media", actions: [{ id: "image", label: "Image", icon: "Image" }, { id: "link", label: "Link", icon: "Link" }] },
      { id: "content", label: "Content", actions: [{ id: "table", label: "Table", icon: "Table" }, { id: "code", label: "Code", icon: "Code" }] },
    ] },
    { id: "view", label: "View", groups: [{ id: "layout", label: "Layout", actions: [{ id: "grid", label: "Grid", icon: "Grid" }, { id: "list", label: "List", icon: "LayoutList" }] }] },
  ];
</script>
<Story name="Workspace toolbar" asChild>
  <div class="demo">
    <div class="app-header"><span><Icon name="Layers" size="sm" /> WORKSPACE / EDITOR</span><strong>Quarterly product review</strong><span class="saved"><Icon name="Check" size="xs" /> Saved</span></div>
    <Ribbon {tabs} onActionClick={(action) => last = `${action.label} selected`} />
    <div class="document"><div class="page"><div class="eyebrow">PRODUCT NOTES · DECEMBER 2026</div><h1>Make complex work feel clear.</h1><p>Design the experience around the decisions a person needs to make. Keep the context close to the action, make the next step obvious, and let detail unfold when needed.</p><div class="rule"></div><h2>What we are building</h2><p>A connected set of focused products with a shared visual language.</p></div></div>
    <div class="app-footer"><span>{last}</span><span>Page 1 of 1</span></div>
  </div>
</Story>
<Story name="Narrow workspace" asChild><div class="narrow"><Ribbon {tabs} density="compact" /></div></Story>
<style>
 .narrow { width:min(100%,270px);padding:24px; }
 .demo { width:min(100%,1020px);border:1px solid #e0e6e2;border-radius:11px;overflow:hidden;background:#fff;font-family:var(--bf-font-body);box-shadow:0 12px 35px #15251d0a; } .app-header,.app-footer { display:flex;align-items:center;justify-content:space-between;gap:15px;padding:13px 19px;border-bottom:1px solid #e8ece9;font-size:11px;color:#66736d; } .app-header>span:first-child { display:flex;align-items:center;gap:7px;font-weight:800;letter-spacing:.06em; } .app-header strong { color:#27312c;font-size:13px; } .saved { display:flex;align-items:center;gap:5px;color:#35754b; } .document { display:grid;place-items:start center;min-height:410px;padding:40px 24px;background:#f6f7f6; } .page { box-sizing:border-box;width:min(100%,650px);min-height:360px;padding:48px 54px;background:#fff;box-shadow:0 5px 18px #0d26100e; } .eyebrow { color:#536158;font-size:10px;letter-spacing:.1em;font-weight:800; } h1 { margin:18px 0 12px;font-size:28px;letter-spacing:-.04em; } h2 { margin:24px 0 7px;font-size:16px; } p { max-width:54ch;color:#626e67;font-size:13px;line-height:1.65; } .rule { height:1px;margin-top:28px;background:#e5eae6; } .app-footer { border-top:1px solid #e8ece9;border-bottom:0; }
</style>
