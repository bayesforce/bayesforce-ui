<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import Drawer from "../../src/lib/organisms/Drawer.svelte";
  const { Story } = defineMeta({ title: "Organisms/Drawer", component: Drawer });
</script>
<script lang="ts">
  import Icon from "../../src/lib/atoms/Icon.svelte";
  let open = $state(false);
  let leftOpen = $state(false);
  let workspace = $state("Bayesforce Studio");
  let domain = $state("studio.bayesforce.ai");
</script>
<Story name="Workspace settings" asChild>
  <div class="demo"><div class="card"><div class="eyebrow"><Icon name="Settings" size="sm" /> WORKSPACE SETTINGS</div><h2>Configure your workspace</h2><p>Manage the details your team sees across products.</p><button type="button" class="primary" onclick={() => (open = true)}>Open settings <Icon name="ArrowRight" size="sm" /></button></div>
  <Drawer bind:open title="Workspace settings" description="Manage domain settings and team permissions" width="460px">
    {#snippet children()}
      <div class="form"><div class="section-title">GENERAL</div><label>Workspace title<input bind:value={workspace} /></label><label>Domain prefix<input bind:value={domain} /></label><p>Your changes will be reflected across all connected products.</p></div>
    {/snippet}
    {#snippet footer()}<div class="actions"><button type="button" onclick={() => (open = false)}>Cancel</button><button type="button" class="primary" onclick={() => (open = false)}>Save settings</button></div>{/snippet}
  </Drawer></div>
</Story>
<Story name="Left drawer with long content" asChild>
  <div class="demo">
    <button type="button" onclick={() => (leftOpen = true)}>Open activity drawer</button>
    <Drawer bind:open={leftOpen} side="left" title="Activity" description="Recent workspace events" width="380px">
      {#snippet children()}
        <div class="activity-list">
          {#each Array.from({ length: 20 }, (_, index) => index + 1) as number}
            <p>Activity event {number}: workspace changes are ready to review.</p>
          {/each}
        </div>
      {/snippet}
      {#snippet footer()}<button type="button" onclick={() => (leftOpen = false)}>Done</button>{/snippet}
    </Drawer>
  </div>
</Story>
<style>
 .demo { padding:28px;font-family:var(--bf-font-body); } .card { max-width:600px;padding:35px;border:1px solid #e3e8e5;border-radius:13px;background:#fff;box-shadow:0 12px 35px #18241b0a; } .eyebrow,.section-title { display:flex;align-items:center;gap:7px;color:#687570;font-size:11px;font-weight:800;letter-spacing:.09em; } h2 { margin:22px 0 6px;font-size:27px;letter-spacing:-.04em; } p { color:#536158;font-size:13px;line-height:1.5; } .card p { margin:0 0 24px; } button { display:inline-flex;align-items:center;gap:8px;padding:9px 13px;border:1px solid #dbe1de;border-radius:8px;background:#fff;color:#29312e;font:600 12px var(--bf-font-body);cursor:pointer; } button.primary { border-color:#2d3230;background:#2d3230;color:#fff; } .form { display:grid;gap:20px; } label { display:grid;gap:7px;font-size:12px;font-weight:700; } input { box-sizing:border-box;width:100%;padding:10px 11px;border:1px solid #dce3df;border-radius:8px;font:13px var(--bf-font-body); } .form p { margin:0; } .actions { display:flex;justify-content:flex-end;gap:8px; } .activity-list p { margin:0;padding:14px 0;border-bottom:1px solid #edf0ed; }
</style>
