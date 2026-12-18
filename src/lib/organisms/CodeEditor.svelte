<script lang="ts">
  import { onMount } from 'svelte';
  import { basicSetup } from 'codemirror';
  import { Compartment, EditorState, type Extension } from '@codemirror/state';
  import { EditorView } from '@codemirror/view';
  import { HighlightStyle, syntaxHighlighting } from '@codemirror/language';
  import { tags } from '@lezer/highlight';
  import { oneDarkTheme } from '@codemirror/theme-one-dark';
  import Icon from '../atoms/Icon.svelte';

  const defaultLanguages = [
    { value: 'typescript', label: 'TypeScript' }, { value: 'javascript', label: 'JavaScript' },
    { value: 'json', label: 'JSON' }, { value: 'python', label: 'Python' },
    { value: 'sql', label: 'SQL' }, { value: 'cpp', label: 'C++' },
    { value: 'java', label: 'Java' }, { value: 'text', label: 'Plain text' }
  ];
  // Keep One Dark's editor chrome, with syntax colors that meet normal-text contrast.
  const darkSyntax = syntaxHighlighting(HighlightStyle.define([
    { tag: tags.keyword, color: '#d99af2' },
    { tag: [tags.name, tags.deleted, tags.character, tags.propertyName, tags.macroName], color: '#f28c95' },
    { tag: [tags.function(tags.variableName), tags.labelName], color: '#61afef' },
    { tag: [tags.color, tags.constant(tags.name), tags.standard(tags.name), tags.atom, tags.bool], color: '#e5c07b' },
    { tag: [tags.definition(tags.name), tags.separator], color: '#abb2bf' },
    { tag: [tags.typeName, tags.className, tags.number, tags.changed, tags.annotation, tags.modifier, tags.self, tags.namespace], color: '#e5c07b' },
    { tag: [tags.operator, tags.operatorKeyword, tags.url, tags.escape, tags.regexp, tags.link, tags.special(tags.string)], color: '#56b6c2' },
    { tag: [tags.meta, tags.comment], color: '#abb2bf' },
    { tag: [tags.processingInstruction, tags.string, tags.inserted], color: '#98c379' },
    { tag: tags.invalid, color: '#f28c95' },
  ]));
  let {
    value = $bindable(''), onValueChange, onChange,
    language = $bindable('typescript'), onLanguageChange,
    languages = defaultLanguages, variant = 'dark', readOnly = false,
    showLineNumbers = true, showHeader = true, showLanguageSelect = true, showCopy = true, showStatusFooter = true,
    tabSize = 2, fontSize = 13, minHeight = '240px', maxHeight,
    keymap = $bindable<'standard' | 'vim' | 'emacs'>('standard'),
    label = 'Code editor', class: className = ''
  }: {
    value?: string; onValueChange?: (code: string) => void; onChange?: (code: string) => void;
    language?: string; onLanguageChange?: (language: string) => void;
    languages?: { value: string; label: string }[];
    variant?: 'dark' | 'light' | 'minimal'; readOnly?: boolean;
    showLineNumbers?: boolean; showHeader?: boolean; showLanguageSelect?: boolean; showCopy?: boolean; showStatusFooter?: boolean;
    tabSize?: number; fontSize?: number; minHeight?: string; maxHeight?: string;
    keymap?: 'standard' | 'vim' | 'emacs'; label?: string; class?: string;
  } = $props();

  let mount: HTMLDivElement;
  let view = $state<EditorView>();
  let line = $state(1);
  let column = $state(1);
  let copied = $state(false);
  let copyTimer: ReturnType<typeof setTimeout> | undefined;
  let syncingExternal = false;
  const languageSlot = new Compartment();
  const themeSlot = new Compartment();
  const keymapSlot = new Compartment();
  const readOnlySlot = new Compartment();
  const tabSizeSlot = new Compartment();
  const gutterSlot = new Compartment();
  const labelSlot = new Compartment();

  async function languageExtension(name: string): Promise<Extension> {
    switch (name) {
      case 'typescript': return (await import('@codemirror/lang-javascript')).javascript({ typescript: true, jsx: true });
      case 'javascript': return (await import('@codemirror/lang-javascript')).javascript({ jsx: true });
      case 'json': return (await import('@codemirror/lang-json')).json();
      case 'python': return (await import('@codemirror/lang-python')).python();
      case 'sql': return (await import('@codemirror/lang-sql')).sql();
      case 'cpp': return (await import('@codemirror/lang-cpp')).cpp();
      case 'java': return (await import('@codemirror/lang-java')).java();
      default: return [];
    }
  }
  async function keymapExtension(mode: 'standard' | 'vim' | 'emacs'): Promise<Extension> {
    return mode === 'vim' ? (await import('@replit/codemirror-vim')).vim() : mode === 'emacs' ? (await import('@replit/codemirror-emacs')).emacs() : [];
  }
  // Keep optional modes out of the initial bundle and ignore imports that finish after a prop changes.
  async function refreshLanguage(next: string) {
    const editor = view;
    if (!editor) return;
    const extension = await languageExtension(next);
    if (view === editor && language === next) editor.dispatch({ effects: languageSlot.reconfigure(extension) });
  }
  async function refreshKeymap(next: 'standard' | 'vim' | 'emacs') {
    const editor = view;
    if (!editor) return;
    const extension = await keymapExtension(next);
    if (view === editor && keymap === next) editor.dispatch({ effects: keymapSlot.reconfigure(extension) });
  }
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
          languageSlot.of([]),
          themeSlot.of(variant === 'dark' ? [oneDarkTheme, darkSyntax] : []),
          keymapSlot.of([]),
          readOnlySlot.of(EditorState.readOnly.of(readOnly)),
          tabSizeSlot.of(EditorState.tabSize.of(Math.max(1, tabSize))),
          gutterSlot.of(showLineNumbers ? [] : EditorView.theme({ '.cm-gutters': { display: 'none' } })),
          labelSlot.of(EditorView.contentAttributes.of({ 'aria-label': label })),
          EditorView.updateListener.of((update) => {
            if (update.docChanged) {
              const next = update.state.doc.toString();
              value = next;
              if (!syncingExternal) { onValueChange?.(next); onChange?.(next); }
            }
            if (update.selectionSet || update.docChanged) updateSelection(update.view);
          })
        ]
      })
    });
    return () => { view?.destroy(); view = undefined; clearTimeout(copyTimer); };
  });
  $effect(() => { if (view && view.state.doc.toString() !== value) { syncingExternal = true; try { view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: value } }); } finally { syncingExternal = false; } } });
  $effect(() => { if (view) void refreshLanguage(language); });
  $effect(() => { view?.dispatch({ effects: themeSlot.reconfigure(variant === 'dark' ? [oneDarkTheme, darkSyntax] : []) }); });
  $effect(() => { if (view) void refreshKeymap(keymap); });
  $effect(() => { view?.dispatch({ effects: readOnlySlot.reconfigure(EditorState.readOnly.of(readOnly)) }); });
  $effect(() => { view?.dispatch({ effects: tabSizeSlot.reconfigure(EditorState.tabSize.of(Math.max(1, tabSize))) }); });
  $effect(() => { view?.dispatch({ effects: gutterSlot.reconfigure(showLineNumbers ? [] : EditorView.theme({ '.cm-gutters': { display: 'none' } })) }); });
  $effect(() => { view?.dispatch({ effects: labelSlot.reconfigure(EditorView.contentAttributes.of({ 'aria-label': label })) }); });
  async function copy() {
    try { await navigator.clipboard.writeText(value); copied = true; clearTimeout(copyTimer); copyTimer = setTimeout(() => copied = false, 1800); }
    catch { copied = false; }
  }
  function selectLanguage(next: string) { language = next; onLanguageChange?.(next); }
</script>

<div class={`bf-code-editor bf-code-editor--${variant} ${className}`} style={`--bf-code-font-size:${fontSize}px;--bf-code-min-height:${minHeight};${maxHeight ? `--bf-code-max-height:${maxHeight}` : ''}`}>
  {#if showHeader}<header class="bf-code-editor__header"><span class="bf-code-editor__title"><Icon name="Code" size="sm" />{label}</span><div class="bf-code-editor__header-actions">
    {#if showLanguageSelect}<select value={language} aria-label="Code language" onchange={(event) => selectLanguage(event.currentTarget.value)}>{#each languages as option (option.value)}<option value={option.value}>{option.label}</option>{/each}</select>{:else}<span>{languages.find((option) => option.value === language)?.label ?? language}</span>{/if}
    {#if showCopy}<button type="button" aria-label={copied ? 'Copied' : 'Copy code'} onclick={() => void copy()}><Icon name={copied ? 'Check' : 'Copy'} size="sm" />{copied ? 'Copied' : 'Copy'}</button>{/if}
  </div></header>{/if}
  <div bind:this={mount} class="bf-code-editor__stage" role="region" aria-label={label}></div>
  {#if showStatusFooter}<footer><span>Ln {line}, Col {column}</span><span class="bf-code-editor__spacer"></span><label>Keymap <select bind:value={keymap} aria-label="Editor keymap"><option value="standard">Standard</option><option value="vim">Vim</option><option value="emacs">Emacs</option></select></label><span>Spaces: {tabSize}</span><span>{value.length} characters</span></footer>{/if}
</div>
