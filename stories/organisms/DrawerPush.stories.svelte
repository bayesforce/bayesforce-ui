<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import DrawerPush from "../../src/lib/organisms/DrawerPush.svelte";
  const { Story } = defineMeta({ title: "Organisms/DrawerPush", component: DrawerPush });
</script>
<script lang="ts">
  import Icon from "../../src/lib/atoms/Icon.svelte";
  import Badge from "../../src/lib/atoms/Badge.svelte";
  let open = $state(true);
  let narrowOpen = $state(false);
</script>
<Story name="Context inspector" asChild>
  <div class="demo">
    <DrawerPush bind:open title="Context inspector" description="Live session details" width="340px">
      {#snippet children()}
        <div class="stage">
          <div class="eyebrow"><Icon name="ScreenShare" size="sm" /> WORKSPACE / TELEMETRY</div>
          <h2>Deployment overview</h2>
          <p>Review model activity and inspect its current session without losing the main workspace.</p>
          <div class="stage-actions"><button type="button" onclick={() => (open = !open)}><Icon name="PanelLeft" size="sm" /> {open ? "Hide inspector" : "Show inspector"}</button><Badge color="success" dot>Operational</Badge></div>
          <div class="metrics"><div><span>Predictions</span><strong>12,804</strong></div><div><span>Mean latency</span><strong>42 ms</strong></div><div><span>Availability</span><strong>99.98%</strong></div></div>
        </div>
      {/snippet}
      {#snippet content()}
        <div class="section-title">CURRENT SESSION</div>
        <dl><div><dt>Endpoint</dt><dd>/v1/models/predict</dd></div><div><dt>Model</dt><dd>transformer-v2.4</dd></div><div><dt>Region</dt><dd>us-east-1</dd></div><div><dt>Latency</dt><dd>42 ms</dd></div></dl>
        <div class="event"><Badge color="success" dot>200 OK</Badge><span>Updated just now</span></div>
      {/snippet}
      {#snippet footer()}<button type="button" onclick={() => (open = false)}>Done</button>{/snippet}
    </DrawerPush>
  </div>
</Story>
<Story name="Narrow workspace" asChild>
  <div class="narrow-demo">
    <DrawerPush bind:open={narrowOpen} title="Inspector" description="Selected item" width="340px">
      {#snippet children()}
        <div class="stage"><h2>Workspace</h2><p>The page keeps its width while the inspector overlays it in a narrow container.</p><button type="button" onclick={() => (narrowOpen = true)}>Open inspector</button></div>
      {/snippet}
      {#snippet content()}<div class="section-title">ITEM DETAILS</div><p>Use this space for any content your product needs.</p>{/snippet}
      {#snippet footer()}<button type="button" onclick={() => (narrowOpen = false)}>Done</button>{/snippet}
    </DrawerPush>
  </div>
</Story>
<style>
  .narrow-demo { width:min(100%,390px);min-height:360px;border:1px solid #e4e8e6;border-radius:12px;overflow:hidden; }
  .demo { width: min(100%, 1060px); min-height: 420px; border: 1px solid #e4e8e6; border-radius: 12px; overflow: hidden; box-shadow: 0 8px 30px #2028200a; }
  .stage { padding: 36px; font-family: var(--bf-font-body); }
  .eyebrow,.section-title { display:flex;align-items:center;gap:7px;color:#66726e;font-size:11px;font-weight:800;letter-spacing:.08em; }
  h2 { margin:22px 0 8px;font-size:27px;letter-spacing:-.04em; }
  p { max-width:520px;color:#66726e;font-size:14px;line-height:1.6; }
  .stage-actions { display:flex;align-items:center;gap:12px;margin:24px 0 38px; }
  button { display:inline-flex;align-items:center;gap:8px;border:1px solid #dce2df;border-radius:8px;background:white;padding:9px 13px;font:600 12px var(--bf-font-body);cursor:pointer; }
  .metrics { display:grid;grid-template-columns:repeat(3,1fr);gap:10px; }
  .metrics div { padding:17px;border:1px solid #e6eae8;border-radius:9px; }
  .metrics span { display:block;color:#69736f;font-size:11px; }
  .metrics strong { display:block;margin-top:7px;font-size:20px; }
  dl { margin:16px 0 24px; } dl div { padding:13px 0;border-bottom:1px solid #edf0ee; } dt { color:#536158;font-size:11px; } dd { margin:5px 0 0;font-size:13px;font-weight:700; }
  .event { display:flex;align-items:center;gap:12px; } .event span { color:#536158;font-size:11px; }
</style>
