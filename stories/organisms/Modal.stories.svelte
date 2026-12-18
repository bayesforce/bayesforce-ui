<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import Modal from "../../src/lib/organisms/Modal.svelte";
  const { Story } = defineMeta({ title: "Organisms/Modal", component: Modal });
</script>
<script lang="ts">
  import Icon from "../../src/lib/atoms/Icon.svelte";
  let open = $state(false);
  let acknowledged = $state(false);
</script>
<Story name="Review changes" asChild>
  <div class="demo"><div class="card"><div class="eyebrow"><Icon name="Edit" size="sm" /> RELEASE REVIEW</div><h2>Ready to publish?</h2><p>Preview the final confirmation dialog before releasing changes to your team.</p><button type="button" class="primary" onclick={() => (open = true)}>Review changes <Icon name="ArrowRight" size="sm" /></button></div>
  <Modal bind:open title="Publish workspace changes" description="Review this update before making it available to your team.">
    {#snippet children()}
      <div class="summary"><div class="summary-icon"><Icon name="Check" size="md" /></div><div><strong>3 settings updated</strong><p>Workspace title, domain, and member access will be published.</p></div></div>
      <label class="confirm"><input type="checkbox" bind:checked={acknowledged} /> I have reviewed these changes</label>
    {/snippet}
    {#snippet footer()}<div class="actions"><button type="button" onclick={() => (open = false)}>Cancel</button><button type="button" class="primary" disabled={!acknowledged} onclick={() => (open = false)}>Publish changes</button></div>{/snippet}
  </Modal></div>
</Story>
<style>
 .demo { padding:28px;font-family:var(--bf-font-body); } .card { max-width:600px;padding:35px;border:1px solid #e3e8e5;border-radius:13px;background:#fff;box-shadow:0 12px 35px #18241b0a; } .eyebrow { display:flex;align-items:center;gap:7px;color:#687570;font-size:11px;font-weight:800;letter-spacing:.09em; } h2 { margin:22px 0 6px;font-size:27px;letter-spacing:-.04em; } p { color:#536158;font-size:13px;line-height:1.5; } .card p { margin:0 0 24px; } button { display:inline-flex;align-items:center;gap:8px;padding:9px 13px;border:1px solid #dbe1de;border-radius:8px;background:#fff;color:#29312e;font:600 12px var(--bf-font-body);cursor:pointer; } button.primary { border-color:#2d3230;background:#2d3230;color:#fff; } button:disabled { opacity:.45;cursor:not-allowed; } .summary { display:flex;gap:14px;padding:18px;border:1px solid #e1e7e3;border-radius:9px;background:#fafbf9; } .summary-icon { display:grid;place-items:center;width:34px;height:34px;flex:none;border-radius:50%;background:#e8f3eb;color:#267647; } .summary strong { font-size:13px; } .summary p { margin:5px 0 0;font-size:12px; } .confirm { display:flex;align-items:center;gap:8px;margin-top:20px;font-size:12px; } .actions { display:flex;justify-content:flex-end;gap:8px; }
</style>
