<script lang="ts">
  import { onMount } from 'svelte';
  import { basicSetup } from 'codemirror';
  import { Compartment, EditorState, type Extension } from '@codemirror/state';
  import { EditorView } from '@codemirror/view';
  import { javascript } from '@codemirror/lang-javascript';
  import { json } from '@codemirror/lang-json';
  import { python } from '@codemirror/lang-python';
  import { sql } from '@codemirror/lang-sql';
  import { cpp } from '@codemirror/lang-cpp';
  import { java } from '@codemirror/lang-java';
  import { oneDark } from '@codemirror/theme-one-dark';
  import { vim } from '@replit/codemirror-vim';
  import { emacs } from '@replit/codemirror-emacs';
  import Icon from '../atoms/Icon.svelte';

  const defaultLanguages = [
    { value: 'typescript', label: 'TypeScript' }, { value: 'javascript', label: 'JavaScript' },
    { value: 'json', label: 'JSON' }, { value: 'python', label: 'Python' },
    { value: 'sql', label: 'SQL' }, { value: 'cpp', label: 'C++' },
    { value: 'java', label: 'Java' }, { value: 'text', label: 'Plain text' }
  ];
  let {
    value = $bindable(''), onChange,
    language = $bindable('typescript'), onLanguageChange,
    languages = defaultLanguages, variant = 'dark', readOnly = false,
    showLineNumbers = true, showLanguageSelect = true, showCopy = true, showStatusFooter = true,
    tabSize = 2, fontSize = 13, minHeight = '240px', maxHeight,
    keymap = $bindable<'standard' | 'vim' | 'emacs'>('standard'),
    label = 'Code editor', class: className = ''
  }: {
    value?: string; onChange?: (code: string) => void;
    language?: string; onLanguageChange?: (language: string) => void;
    languages?: { value: string; label: string }[];
    variant?: 'dark' | 'light' | 'minimal'; readOnly?: boolean;
    showLineNumbers?: boolean; showLanguageSelect?: boolean; showCopy?: boolean; showStatusFooter?: boolean;
    tabSize?: number; fontSize?: number; minHeight?: string; maxHeight?: string;
    keymap?: 'standard' | 'vim' | 'emacs'; label?: string; class?: string;
  } = $props();

  let mount: HTMLDivElement;
  let view = $state<EditorView>();
  let line = $state(1);
  let column = $state(1);
  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;
  const languageSlot = new Compartment();
  const themeSlot = new Compartment();
  const keymapSlot = new Compartment();
  const readOnlySlot = new Compartment();
  const tabSizeSlot = new Compartment();
  const gutterSlot = new Compartment();

  function languageExtension(name: string): Extension {
    switch (name) {
      case 'typescript': return javascript({ typescript: true, jsx: true });
      case 'javascript': return javascript({ jsx: true });
      case 'json': return json();
      case 'python': return python();
      case 'sql': return sql();
      case 'cpp': return cpp();
      case 'java': return java();
      default: return [];
    }
  }
  function keymapExtension(mode: 'standard' | 'vim' | 'emacs'): Extension { return mode === 'vim' ? vim() : mode === 'emacs' ? emacs() : []; }
  function updateSelection(editor: EditorView) {
    const head = editor.state.selection.main.head;
    const current = editor.state.doc.lineAt(head);
    line = current.number;
    column = head - current.from + 1;
  }
  onMount(() => {
    view = new EditorView({
      parent: mount,
      state: EditorState.create({
        doc: value,
        extensions: [
          basicSetup,
          languageSlot.of(languageExtension(language)),
          themeSlot.of(variant === 'dark' ? oneDark : []),
          keymapSlot.of(keymapExtension(keymap)),
          readOnlySlot.of(EditorState.readOnly.of(readOnly)),
          tabSizeSlot.of(EditorState.tabSize.of(Math.max(1, tabSize))),
          gutterSlot.of(showLineNumbers ? [] : EditorView.theme({ '.cm-gutters': { display: 'none' } })),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) { value = update.state.doc.toString(); onChange?.(value); }
            if (update.selectionSet || update.docChanged) updateSelection(update.view);
          })
        ]
      })
    });
    return () => { view?.destroy(); view = undefined; clearTimeout(copyTimer); };
  });
  $effect(() => { if (view && view.state.doc.toString() !== value) view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: value } }); });
  $effect(() => { view?.dispatch({ effects: languageSlot.reconfigure(languageExtension(language)) }); });
  $effect(() => { view?.dispatch({ effects: themeSlot.reconfigure(variant === 'dark' ? oneDark : []) }); });
  $effect(() => { view?.dispatch({ effects: keymapSlot.reconfigure(keymapExtension(keymap)) }); });
  $effect(() => { view?.dispatch({ effects: readOnlySlot.reconfigure(EditorState.readOnly.of(readOnly)) }); });
  $effect(() => { view?.dispatch({ effects: tabSizeSlot.reconfigure(EditorState.tabSize.of(Math.max(1, tabSize))) }); });
  $effect(() => { view?.dispatch({ effects: gutterSlot.reconfigure(showLineNumbers ? [] : EditorView.theme({ '.cm-gutters': { display: 'none' } })) }); });
  async function copy() {
    try { await navigator.clipboard.writeText(value); copied = true; clearTimeout(copyTimer); copyTimer = setTimeout(() => copied = false, 1800); }
    catch { copied = false; }
  }
  function selectLanguage(next: string) { language = next; onLanguageChange?.(next); }
</script>

<div class={`bf-code-editor bf-code-editor--${variant} ${className}`} style={`--bf-code-font-size:${fontSize}px;--bf-code-min-height:${minHeight};${maxHeight ? `--bf-code-max-height:${maxHeight}` : ''}`}>
  <header class="bf-code-editor__header"><span class="bf-code-editor__title"><Icon name="Code" size="sm" />{label}</span><div class="bf-code-editor__header-actions">
    {#if showLanguageSelect}<select value={language} aria-label="Code language" onchange={(event) => selectLanguage(event.currentTarget.value)}>{#each languages as option (option.value)}<option value={option.value}>{option.label}</option>{/each}</select>{:else}<span>{languages.find((option) => option.value === language)?.label ?? language}</span>{/if}
    {#if showCopy}<button type="button" aria-label={copied ? 'Copied' : 'Copy code'} onclick={() => void copy()}><Icon name={copied ? 'Check' : 'Copy'} size="sm" />{copied ? 'Copied' : 'Copy'}</button>{/if}
  </div></header>
  <div bind:this={mount} class="bf-code-editor__stage" role="region" aria-label={label}></div>
  {#if showStatusFooter}<footer><span>Ln {line}, Col {column}</span><span class="bf-code-editor__spacer"></span><label>Keymap <select bind:value={keymap} aria-label="Editor keymap"><option value="standard">Standard</option><option value="vim">Vim</option><option value="emacs">Emacs</option></select></label><span>Spaces: {tabSize}</span><span>{value.length} characters</span></footer>{/if}
</div>
