import { useRef, useEffect, useState } from 'react';
import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Undo2,
  Redo2,
  Highlighter,
  Palette,
  Square,
  Image as ImageIcon,
  Video,
  Link2,
  Search,
  RemoveFormatting,
  Minus,
  Printer,
  Upload,
  X,
} from 'lucide-react';
import { uploadAstroImage } from '../lib/supabase';

const FONT_FAMILIES = [
  { label: 'Manrope (Default)', value: 'Manrope, sans-serif' },
  { label: 'Playfair Serif', value: '"Playfair Display", Georgia, serif' },
  { label: 'Georgia', value: 'Georgia, serif' },
  { label: 'Arial', value: 'Arial, sans-serif' },
  { label: 'Times New Roman', value: '"Times New Roman", serif' },
  { label: 'Verdana', value: 'Verdana, sans-serif' },
  { label: 'Courier New', value: '"Courier New", monospace' },
];

const FONT_SIZES = [
  { label: '12px', value: '1' },
  { label: '14px', value: '2' },
  { label: '16px', value: '3' },
  { label: '18px', value: '4' },
  { label: '22px', value: '5' },
  { label: '28px', value: '6' },
  { label: '34px', value: '7' },
];

function extractYouTubeEmbed(url: string): string | null {
  try {
    const u = new URL(url.trim());
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (u.hostname.includes('youtube.com')) {
      const v = u.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (u.pathname.startsWith('/shorts/')) {
        const id = u.pathname.split('/shorts/')[1]?.split('/')[0];
        return id ? `https://www.youtube.com/embed/${id}` : null;
      }
      if (u.pathname.startsWith('/embed/')) return url.trim();
    }
  } catch {
    return null;
  }
  return null;
}

export default function RichArticleEditor({
  value,
  onChange,
  onPrint,
}: {
  value: string;
  onChange: (html: string) => void;
  onPrint?: () => void;
}) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [textColor, setTextColor] = useState('#FDE68A');
  const [highlightColor, setHighlightColor] = useState('#78350F');
  const [showFindReplace, setShowFindReplace] = useState(false);
  const [findText, setFindText] = useState('');
  const [replaceText, setReplaceText] = useState('');
  const [findStatus, setFindStatus] = useState('');
  const [showMediaPanel, setShowMediaPanel] = useState<'none' | 'image' | 'video' | 'link'>('none');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaCaption, setMediaCaption] = useState('');
  const [uploading, setUploading] = useState(false);

  // Sync external value changes (e.g., when switching article to Edit or resetting)
  useEffect(() => {
    const el = editorRef.current;
    if (!el) return;
    if (el.innerHTML !== value) {
      el.innerHTML = value || '';
    }
  }, [value]);

  const emitChange = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const exec = (cmd: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, arg);
    emitChange();
  };

  const applyShadingBox = () => {
    editorRef.current?.focus();
    const sel = window.getSelection();
    const selectedText = sel && sel.toString().trim() ? sel.toString() : 'Shaded highlight paragraph...';
    const html = `<div style="background:rgba(255,153,51,0.14);border-left:3px solid #FF9933;padding:12px 16px;border-radius:10px;margin:12px 0;color:#FDE68A;">${selectedText}</div><p><br></p>`;
    document.execCommand('insertHTML', false, html);
    emitChange();
  };

  const handleInsertImageFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadAstroImage(file, 'articles');
      insertImageHtml(url, file.name);
      setShowMediaPanel('none');
    } catch (err) {
      setFindStatus(`Image upload failed: ${(err as Error).message}`);
    } finally {
      setUploading(false);
    }
  };

  const insertImageHtml = (url: string, caption = '') => {
    const clean = url.trim();
    if (!clean) return;
    editorRef.current?.focus();
    const safeCap = caption.trim();
    const html = `<figure style="margin:16px 0;text-align:center;"><img src="${clean}" alt="${safeCap || 'Article image'}" style="max-width:100%;border-radius:12px;border:1px solid #2E2019;display:inline-block;" />${
      safeCap
        ? `<figcaption style="font-size:12px;color:#A1A1AA;margin-top:6px;">${safeCap}</figcaption>`
        : ''
    }</figure><p><br></p>`;
    document.execCommand('insertHTML', false, html);
    emitChange();
  };

  const insertVideoHtml = (url: string, caption = '') => {
    const clean = url.trim();
    if (!clean) return;
    editorRef.current?.focus();
    const ytEmbed = extractYouTubeEmbed(clean);
    let html = '';
    if (ytEmbed) {
      html = `<div style="margin:16px 0;position:relative;padding-bottom:56.25%;height:0;overflow:hidden;border-radius:12px;border:1px solid #FF9933;"><iframe src="${ytEmbed}" title="${caption || 'Video'}" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0;" allowfullscreen></iframe></div><p><br></p>`;
    } else {
      html = `<p style="margin:12px 0;"><a href="${clean}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:10px;background:#1F140E;border:1px solid #FF9933;color:#FDE68A;text-decoration:none;font-weight:600;">▶ ${caption || clean}</a></p>`;
    }
    document.execCommand('insertHTML', false, html);
    emitChange();
  };

  const insertLinkHtml = (url: string, label = '') => {
    const clean = url.trim();
    if (!clean) return;
    editorRef.current?.focus();
    const sel = window.getSelection();
    if (sel && sel.toString().trim()) {
      document.execCommand('createLink', false, clean);
    } else {
      const html = `<a href="${clean}" target="_blank" rel="noopener noreferrer" style="color:#FF9933;text-decoration:underline;">${label || clean}</a> `;
      document.execCommand('insertHTML', false, html);
    }
    emitChange();
  };

  const handleFindReplaceAll = (singleOnly = false) => {
    if (!editorRef.current || !findText) {
      setFindStatus('Enter text to find.');
      return;
    }
    const escaped = findText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, singleOnly ? 'i' : 'gi');
    const current = editorRef.current.innerHTML;
    const matches = current.match(regex);
    if (!matches || matches.length === 0) {
      setFindStatus(`No matches found for "${findText}".`);
      return;
    }
    editorRef.current.innerHTML = current.replace(regex, replaceText);
    emitChange();
    setFindStatus(
      singleOnly
        ? `Replaced 1 occurrence of "${findText}".`
        : `Replaced ${matches.length} occurrence(s) of "${findText}".`
    );
  };

  const btnClass =
    'p-1.5 rounded-lg bg-[#140D09] border border-[#2E2019] text-zinc-200 hover:border-[#FF9933] hover:text-[#FDE68A] transition-colors cursor-pointer';

  return (
    <div className="rounded-2xl bg-[#090605] border border-[#2E2019] overflow-hidden">
      {/* Row 1: Undo/Redo, Paragraph Style, Font Family, Font Size */}
      <div className="flex flex-wrap items-center gap-1.5 p-2 bg-[#1A110C] border-b border-[#2E2019]">
        <button type="button" onClick={() => exec('undo')} title="Undo" className={btnClass}>
          <Undo2 className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => exec('redo')} title="Redo" className={btnClass}>
          <Redo2 className="w-3.5 h-3.5" />
        </button>

        <select
          aria-label="Paragraph Style"
          onChange={(e) => {
            exec('formatBlock', e.target.value);
            e.target.value = 'P';
          }}
          defaultValue="P"
          className="px-2 py-1 rounded-lg bg-[#140D09] border border-[#2E2019] text-zinc-200 text-xs cursor-pointer"
        >
          <option value="P">Paragraph</option>
          <option value="H1">Heading 1</option>
          <option value="H2">Heading 2</option>
          <option value="H3">Heading 3</option>
          <option value="BLOCKQUOTE">Quote Block</option>
        </select>

        <select
          aria-label="Font Family"
          onChange={(e) => exec('fontName', e.target.value)}
          defaultValue={FONT_FAMILIES[0].value}
          className="px-2 py-1 rounded-lg bg-[#140D09] border border-[#2E2019] text-zinc-200 text-xs max-w-[130px] cursor-pointer"
        >
          {FONT_FAMILIES.map((f) => (
            <option key={f.label} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>

        <select
          aria-label="Font Size"
          onChange={(e) => exec('fontSize', e.target.value)}
          defaultValue="3"
          className="px-2 py-1 rounded-lg bg-[#140D09] border border-[#2E2019] text-zinc-200 text-xs cursor-pointer"
        >
          {FONT_SIZES.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>

      {/* Row 2: B / I / U / S, Colors, Shading, Align, Lists */}
      <div className="flex flex-wrap items-center gap-1.5 p-2 bg-[#140D09] border-b border-[#2E2019]">
        <button type="button" onClick={() => exec('bold')} title="Bold" className={btnClass}>
          <Bold className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => exec('italic')} title="Italic" className={btnClass}>
          <Italic className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => exec('underline')} title="Underline" className={btnClass}>
          <Underline className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => exec('strikeThrough')} title="Strikethrough" className={btnClass}>
          <Strikethrough className="w-3.5 h-3.5" />
        </button>

        {/* Font Color */}
        <label title="Font Color" className="inline-flex items-center gap-1 px-1.5 py-1 rounded-lg bg-[#090605] border border-[#2E2019] cursor-pointer">
          <Palette className="w-3.5 h-3.5 text-[#FF9933]" />
          <input
            type="color"
            value={textColor}
            onChange={(e) => {
              setTextColor(e.target.value);
              exec('foreColor', e.target.value);
            }}
            className="w-4 h-4 bg-transparent border-0 cursor-pointer"
          />
        </label>

        {/* Highlight Color */}
        <label title="Text Highlight Color" className="inline-flex items-center gap-1 px-1.5 py-1 rounded-lg bg-[#090605] border border-[#2E2019] cursor-pointer">
          <Highlighter className="w-3.5 h-3.5 text-[#FDE68A]" />
          <input
            type="color"
            value={highlightColor}
            onChange={(e) => {
              setHighlightColor(e.target.value);
              exec('hiliteColor', e.target.value);
            }}
            className="w-4 h-4 bg-transparent border-0 cursor-pointer"
          />
        </label>

        {/* Shading Box */}
        <button type="button" onClick={applyShadingBox} title="Paragraph Shading Box" className={btnClass}>
          <Square className="w-3.5 h-3.5 fill-[#FF9933]/35 text-[#FF9933]" />
        </button>

        {/* Align */}
        <button type="button" onClick={() => exec('justifyLeft')} title="Align Left" className={btnClass}>
          <AlignLeft className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => exec('justifyCenter')} title="Align Center" className={btnClass}>
          <AlignCenter className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => exec('justifyRight')} title="Align Right" className={btnClass}>
          <AlignRight className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => exec('justifyFull')} title="Justify" className={btnClass}>
          <AlignJustify className="w-3.5 h-3.5" />
        </button>

        {/* Lists & Divider */}
        <button type="button" onClick={() => exec('insertUnorderedList')} title="Bullet List" className={btnClass}>
          <List className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => exec('insertOrderedList')} title="Numbered List" className={btnClass}>
          <ListOrdered className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => exec('insertHorizontalRule')} title="Insert Divider Line" className={btnClass}>
          <Minus className="w-3.5 h-3.5" />
        </button>
        <button type="button" onClick={() => exec('removeFormat')} title="Clear Formatting" className={btnClass}>
          <RemoveFormatting className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Row 3: Insert Image / Video / Link, Find & Replace, Print (Admin) */}
      <div className="flex flex-wrap items-center gap-1.5 p-2 bg-[#1A110C] border-b border-[#2E2019]">
        <button
          type="button"
          onClick={() => setShowMediaPanel((p) => (p === 'image' ? 'none' : 'image'))}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#140D09] border border-[#2E2019] hover:border-[#FF9933] text-[11px] font-semibold text-[#FDE68A] cursor-pointer"
        >
          <ImageIcon className="w-3.5 h-3.5 text-[#FF9933]" />
          Image
        </button>
        <button
          type="button"
          onClick={() => setShowMediaPanel((p) => (p === 'video' ? 'none' : 'video'))}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#140D09] border border-[#2E2019] hover:border-[#FF9933] text-[11px] font-semibold text-[#FDE68A] cursor-pointer"
        >
          <Video className="w-3.5 h-3.5 text-[#FF9933]" />
          Video / Media
        </button>
        <button
          type="button"
          onClick={() => setShowMediaPanel((p) => (p === 'link' ? 'none' : 'link'))}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#140D09] border border-[#2E2019] hover:border-[#FF9933] text-[11px] font-semibold text-[#FDE68A] cursor-pointer"
        >
          <Link2 className="w-3.5 h-3.5 text-[#FF9933]" />
          Link
        </button>
        <button
          type="button"
          onClick={() => setShowFindReplace((v) => !v)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#140D09] border border-[#2E2019] hover:border-[#FF9933] text-[11px] font-semibold text-zinc-200 cursor-pointer"
        >
          <Search className="w-3.5 h-3.5 text-[#FF9933]" />
          Find &amp; Replace
        </button>
        {onPrint && (
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#140D09] border border-[#2ED573]/40 hover:bg-[#2ED573]/15 text-[11px] font-semibold text-[#2ED573] cursor-pointer ml-auto"
          >
            <Printer className="w-3.5 h-3.5" />
            Print (Admin)
          </button>
        )}
      </div>

      {/* Inline Insert Media Drawer */}
      {showMediaPanel !== 'none' && (
        <div className="p-3 bg-[#120B08] border-b border-[#FF9933]/30 space-y-2 text-xs">
          <div className="flex items-center justify-between text-[#FDE68A] font-bold">
            <span>
              {showMediaPanel === 'image'
                ? 'Insert Image Between Paragraphs'
                : showMediaPanel === 'video'
                  ? 'Insert YouTube / Video / Media Link'
                  : 'Insert Clickable Link'}
            </span>
            <button
              type="button"
              onClick={() => setShowMediaPanel('none')}
              className="text-zinc-400 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          {showMediaPanel === 'image' && (
            <label className="flex items-center justify-center gap-2 py-2 px-3 rounded-lg border border-dashed border-[#FF9933]/50 bg-[#090605] text-[#FDE68A] cursor-pointer hover:border-[#FF9933]">
              <Upload className="w-3.5 h-3.5" />
              {uploading ? 'Uploading...' : 'Upload Image from Phone / PC'}
              <input type="file" accept="image/*" className="hidden" onChange={handleInsertImageFile} />
            </label>
          )}
          <input
            value={mediaUrl}
            onChange={(e) => setMediaUrl(e.target.value)}
            placeholder={
              showMediaPanel === 'image'
                ? 'Or paste Image URL (https://... or /images/...)'
                : showMediaPanel === 'video'
                  ? 'Paste YouTube URL or Media Link (https://...)'
                  : 'Paste URL (https://... or #services)'
            }
            className="w-full px-3 py-1.5 rounded-lg bg-[#090605] border border-[#2E2019] text-white text-xs"
          />
          <div className="flex gap-2">
            <input
              value={mediaCaption}
              onChange={(e) => setMediaCaption(e.target.value)}
              placeholder={
                showMediaPanel === 'link' ? 'Link Text (optional)' : 'Caption (optional)'
              }
              className="flex-1 px-3 py-1.5 rounded-lg bg-[#090605] border border-[#2E2019] text-white text-xs"
            />
            <button
              type="button"
              onClick={() => {
                if (showMediaPanel === 'image') insertImageHtml(mediaUrl, mediaCaption);
                if (showMediaPanel === 'video') insertVideoHtml(mediaUrl, mediaCaption);
                if (showMediaPanel === 'link') insertLinkHtml(mediaUrl, mediaCaption);
                setMediaUrl('');
                setMediaCaption('');
                setShowMediaPanel('none');
              }}
              className="px-3 py-1.5 rounded-lg bg-[#FF9933] text-[#090605] font-bold cursor-pointer"
            >
              Insert
            </button>
          </div>
        </div>
      )}

      {/* Inline Find & Replace Drawer */}
      {showFindReplace && (
        <div className="p-3 bg-[#120B08] border-b border-[#FF9933]/30 space-y-2 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input
              value={findText}
              onChange={(e) => setFindText(e.target.value)}
              placeholder="Find text..."
              className="px-3 py-1.5 rounded-lg bg-[#090605] border border-[#2E2019] text-white"
            />
            <input
              value={replaceText}
              onChange={(e) => setReplaceText(e.target.value)}
              placeholder="Replace with..."
              className="px-3 py-1.5 rounded-lg bg-[#090605] border border-[#2E2019] text-white"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleFindReplaceAll(true)}
              className="px-3 py-1 rounded-lg bg-[#1F140E] border border-[#FF9933]/40 text-[#FDE68A] font-bold cursor-pointer"
            >
              Replace One
            </button>
            <button
              type="button"
              onClick={() => handleFindReplaceAll(false)}
              className="px-3 py-1 rounded-lg bg-[#FF9933] text-[#090605] font-bold cursor-pointer"
            >
              Replace All
            </button>
            {findStatus && <span className="text-[#2ED573] text-[11px]">{findStatus}</span>}
          </div>
        </div>
      )}

      {/* Editable Canvas */}
      <div
        ref={editorRef}
        contentEditable
        suppressContentEditableWarning
        onInput={emitChange}
        onBlur={emitChange}
        data-placeholder="Write your article here... Use the toolbar above to format text, add colors, shading, bullets, images, or videos."
        className="article-rich-content min-h-[260px] max-h-[460px] overflow-y-auto p-4 text-sm text-zinc-200 leading-relaxed focus:outline-none empty:before:content-[attr(data-placeholder)] empty:before:text-zinc-500"
      />
    </div>
  );
}
