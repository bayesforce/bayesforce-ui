<script module lang="ts">
  import { defineMeta } from '@storybook/sveltekit';
  import FileItem from '../../src/lib/atoms/FileItem.svelte';

  const { Story } = defineMeta({
    title: 'Atoms/FileItem', component: FileItem,
    argTypes: {
      size: { control: { type: 'number', min: 20, max: 64 } },
      iconSize: { control: { type: 'number', min: 16, max: 64 } },
      showFileName: { control: 'boolean' },
      hideExtension: { control: 'boolean' },
      noBreak: { control: 'boolean' },
      color: { control: 'color' }
    }
  });
</script>

<script lang="ts">let notice = $state('');</script>

<Story name="Playground" args={{ filename: 'portfolio_report.pdf', fileSize: '2.4 MB', description: 'Quarterly report', size: 32, showFileName: true, hideExtension: false, noBreak: false }} />
<Story name="File types and actions" asChild><div class="files">
  <FileItem filename="quarterly_report.pdf" fileSize="3.2 MB" description="Report" onOpen={() => notice = 'Opening quarterly report'} onDownload={() => notice = 'Download requested for quarterly report'} />
  <FileItem filename="portfolio_positions.csv" fileSize="14.8 MB" description="Dataset" onOpen={() => notice = 'Opening portfolio positions'} onDownload={() => notice = 'Download requested for portfolio positions'} />
  <FileItem filename="analytics_dashboard.jpg" fileSize="68 KB" description="Preview image" thumbnailUrl="/brand/chat/analytics.jpg" url="/brand/chat/analytics.jpg" onDownload={() => notice = 'Download requested for analytics dashboard'} />
  <span aria-live="polite" class="notice">{notice}</span>
</div></Story>
<Story name="Display options" asChild><div class="files"><FileItem filename="archive.final.tar.gz" hideExtension description="Extension hidden" /><FileItem filename="long_portfolio_report_version_2026_final.pdf" noBreak fileSize="2.4 MB" /><FileItem filename="data.json" showFileName={false} onOpen={() => notice = 'Opening data'} /><span aria-live="polite" class="notice">{notice}</span></div></Story>

<style>.files { display: grid; justify-items: start; gap: 0.8rem; max-width: 420px; padding: 1rem; }.notice { min-height: 1rem; color: #62666c; font: 500 0.75rem var(--bf-font-body, sans-serif); }</style>
