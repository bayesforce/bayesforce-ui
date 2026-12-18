<script module lang="ts">
  import { defineMeta } from "@storybook/sveltekit";
  import DetailPanel from "../../src/lib/organisms/DetailPanel.svelte";
  const { Story } = defineMeta({ title: "Organisms/DetailPanel", component: DetailPanel });
</script>
<script lang="ts">
  import Icon from "../../src/lib/atoms/Icon.svelte";
  let open = $state(false);
</script>
<Story name="Member profile" asChild>
  <div class="demo"><div class="preview"><span class="eyebrow">TEAM / MEMBERS</span><h2>Member directory</h2><p>Inspect account details while staying in the directory.</p><button type="button" onclick={() => (open = true)}><Icon name="User" size="sm" /> Inspect member</button></div>
  <DetailPanel bind:open title="Sarah Chen" subtitle="Lead systems architect · ID #9021" status="Active member" onEdit={() => (open = false)} tabs={[
    {id:"overview",label:"Overview",fields:[{label:"Email address",value:"sarah.chen@example.com"},{label:"Department",value:"Machine Learning"},{label:"Joined",value:"Jan 14, 2024"},{label:"Security role",value:"Admin / Billing"}]},
    {id:"activity",label:"Activity",fields:[{label:"Last active",value:"2 hours ago"},{label:"Latest action",value:"Deployed transformer-v2.4"}]},
  ]}/></div>
</Story>
<style>
 .demo { padding:26px;font-family:var(--bf-font-body); } .preview { max-width:650px;padding:32px;border:1px solid #e5e9e7;border-radius:13px;background:#fff; } .eyebrow { font-size:11px;font-weight:800;letter-spacing:.1em;color:#67726e; } h2 { margin:15px 0 5px;font-size:27px;letter-spacing:-.04em; } p { margin:0 0 24px;color:#68736f;font-size:13px; } button { display:inline-flex;align-items:center;gap:8px;padding:10px 14px;border:0;border-radius:8px;background:#2b3030;color:white;font:600 12px var(--bf-font-body);cursor:pointer; }
</style>
