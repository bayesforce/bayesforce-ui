<script lang="ts">
  import sanitizeHtml from 'sanitize-html';
  import Icon from '../atoms/Icon.svelte';
  import type { IconName } from '../atoms/iconCatalogue.js';
  let {
    value = $bindable(''), label = 'Rich text editor', onValueChange, onChange, onPublish,
    readOnly = false, placeholder = 'Write something…',
    showOutline = false, showWordCount = true, showToolbar = true,
    class: className = ''
  }: {
    value?: string; label?: string; onValueChange?: (html: string) => void; onChange?: (html: string) => void; onPublish?: (html: string) => void;
    readOnly?: boolean; placeholder?: string; showOutline?: boolean; showWordCount?: boolean; showToolbar?: boolean; class?: string;
  } = $props();
  let editor = $state<HTMLDivElement>();
  let blockStyle = $state('p');
  let linkOpen = $state(false);
  let linkUrl = $state('');
  let linkError = $state('');
  let savedSelection: Range | undefined;
  let outline = $state<{ id: string; text: string; level: number }[]>([]);
  let wordCount = $state(0);
  const formatTools: { command: string; label: string; icon: IconName }[] = [
    { command: 'bold', label: 'Bold', icon: 'TextBold' },
    { command: 'italic', label: 'Italic', icon: 'TextItalic' },
    { command: 'underline', label: 'Underline', icon: 'TextUnderline' },
    { command: 'insertUnorderedList', label: 'Bulleted list', icon: 'ListBullet' },
    { command: 'insertOrderedList', label: 'Numbered list', icon: 'ListNumber' },
    { command: 'formatBlock:blockquote', label: 'Quote', icon: 'Quote' },
  ];
  function clean(html: string) {
    return sanitizeHtml(html, {
      allowedTags: ['p','br','strong','b','em','i','u','s','a','code','pre','blockquote','ul','ol','li','div','h1','h2','h3'],
      allowedAttributes: { a: ['href','title','target','rel'] },
      allowedSchemes: ['http','https','mailto'],
      transformTags: { a: (_tag, attrs) => ({ tagName: 'a', attribs: { ...attrs, rel: 'noopener noreferrer' } }) }
    });
  }
  $effect(() => { if (editor && document.activeElement !== editor && editor.innerHTML !== value) { editor.innerHTML = clean(value); refresh(); } });
  function refresh() {
    if (!editor) return;
    wordCount = (editor.textContent?.trim().match(/\S+/g) ?? []).length;
    outline = Array.from(editor.querySelectorAll<HTMLHeadingElement>('h1,h2,h3')).map((heading) => { const id = heading.id || `bf-editor-heading-${crypto.randomUUID()}`; heading.id = id; return { id, text: heading.textContent?.trim() ?? '', level: Number(heading.tagName.slice(1)) }; });
  }
  function change() { if (!editor) return; value = clean(editor.innerHTML); onValueChange?.(value); onChange?.(value); refresh(); }
  function format(command: string) {
    if (!editor || readOnly) return;
    editor.focus();
    const [action, argument] = command.split(':');
    document.execCommand(action, false, argument);
    change();
  }
  function style(next: string) { blockStyle = next; format(`formatBlock:${next}`); }
  function openLink() { savedSelection = window.getSelection()?.rangeCount ? window.getSelection()!.getRangeAt(0).cloneRange() : undefined; linkUrl = ''; linkError = ''; linkOpen = true; }
  function insertLink(event: SubmitEvent) {
    event.preventDefault();
    try {
      const parsed = new URL(linkUrl);
      if (!['http:', 'https:', 'mailto:'].includes(parsed.protocol)) throw new Error('Unsupported link');
      editor?.focus();
      if (savedSelection) { const selection = window.getSelection(); selection?.removeAllRanges(); selection?.addRange(savedSelection); }
      document.execCommand('createLink', false, parsed.href);
      linkOpen = false; change();
    } catch { linkError = 'Enter a valid web or email URL.'; }
  }
  function onBlur() { if (editor && editor.innerHTML !== value) editor.innerHTML = value; }
</script>
<div class={`bf-text-editor ${className}`}>
  {#if showToolbar && !readOnly}<div class="bf-text-editor__toolbar" role="toolbar" aria-label="Formatting">
    <select value={blockStyle} aria-label="Text style" onchange={(event) => style(event.currentTarget.value)}><option value="p">Paragraph</option><option value="h1">Heading 1</option><option value="h2">Heading 2</option><option value="h3">Heading 3</option></select>
    <span class="bf-text-editor__divider"></span>
    {#each formatTools as tool (tool.command)}<button type="button" title={tool.label} aria-label={tool.label} onclick={() => format(tool.command)}><Icon name={tool.icon} size="sm" /></button>{/each}
    <span class="bf-text-editor__divider"></span>
    <button type="button" title="Insert link" aria-label="Insert link" onclick={openLink}><Icon name="Link" size="sm" /></button>
    <button type="button" title="Remove link" aria-label="Remove link" onclick={() => format('unlink')}><Icon name="Unlink" size="sm" /></button>
    <span class="bf-text-editor__divider"></span>
    <button type="button" title="Align left" aria-label="Align left" onclick={() => format('justifyLeft')}><Icon name="AlignLeft" size="sm" /></button>
    <button type="button" title="Align center" aria-label="Align center" onclick={() => format('justifyCenter')}><Icon name="AlignCenter" size="sm" /></button>
    <button type="button" title="Align right" aria-label="Align right" onclick={() => format('justifyRight')}><Icon name="AlignRight" size="sm" /></button>
    <span class="bf-text-editor__divider"></span>
    <button type="button" title="Undo" aria-label="Undo" onclick={() => format('undo')}><Icon name="Undo" size="sm" /></button>
    <button type="button" title="Redo" aria-label="Redo" onclick={() => format('redo')}><Icon name="Redo" size="sm" /></button>
  </div>{/if}
  {#if linkOpen}<form class="bf-text-editor__link" onsubmit={insertLink}><label>Link URL <input bind:value={linkUrl} type="url" placeholder="https://example.com" /></label><button type="submit">Insert</button><button type="button" onclick={() => linkOpen = false}>Cancel</button>{#if linkError}<span role="alert">{linkError}</span>{/if}</form>{/if}
  <div class="bf-text-editor__layout"><div bind:this={editor} class="bf-text-editor__content" contenteditable={!readOnly} role="textbox" aria-multiline="true" aria-label={label} data-placeholder={placeholder} oninput={change} onblur={onBlur}></div>
    {#if showOutline}<aside class="bf-text-editor__outline" aria-label="Document outline"><strong>Outline</strong>{#each outline as heading (heading.id)}<button type="button" style:padding-left={`${(heading.level - 1) * 10}px`} onclick={() => editor?.querySelector(`#${heading.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })}>{heading.text}</button>{:else}<p>No headings yet</p>{/each}</aside>{/if}
  </div>
  {#if showWordCount || onPublish}<footer>{#if showWordCount}<span>{wordCount} words · {editor?.textContent?.length ?? 0} characters</span>{/if}{#if onPublish}<button type="button" disabled={readOnly} onclick={() => onPublish?.(value)}><Icon name="Save" size="sm" />Publish</button>{/if}</footer>{/if}
</div>
