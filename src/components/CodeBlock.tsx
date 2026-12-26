'use client';

import {Check, Copy} from 'lucide-react';
import {Highlight, type PrismTheme} from 'prism-react-renderer';
import {useState} from 'react';
import {useTheme} from '@/lib/theme';

const lightEditorialTheme: PrismTheme = {
  plain: {
    color: '#262624',
    backgroundColor: '#f4f4f1',
  },
  styles: [
    {types: ['comment', 'prolog', 'doctype', 'cdata'], style: {color: '#6e6d67', fontStyle: 'italic'}},
    {types: ['punctuation'], style: {color: '#5c5b56'}},
    {types: ['property', 'tag', 'constant', 'symbol', 'deleted'], style: {color: '#1b4332'}},
    {types: ['boolean', 'number'], style: {color: '#7a3e1d'}},
    {types: ['selector', 'attr-name', 'string', 'char', 'builtin', 'inserted'], style: {color: '#2d5a42'}},
    {types: ['operator', 'entity', 'url'], style: {color: '#52514c'}},
    {types: ['atrule', 'attr-value', 'keyword'], style: {color: '#1e3a5f'}},
    {types: ['function', 'class-name'], style: {color: '#3a345a'}},
    {types: ['regex', 'important', 'variable'], style: {color: '#7a3e1d'}},
  ],
};

const darkEditorialTheme: PrismTheme = {
  plain: {
    color: '#e6e4dd',
    backgroundColor: '#1b1b19',
  },
  styles: [
    {types: ['comment', 'prolog', 'doctype', 'cdata'], style: {color: '#8e8b82', fontStyle: 'italic'}},
    {types: ['punctuation'], style: {color: '#a3a097'}},
    {types: ['property', 'tag', 'constant', 'symbol', 'deleted'], style: {color: '#84b89e'}},
    {types: ['boolean', 'number'], style: {color: '#d9a074'}},
    {types: ['selector', 'attr-name', 'string', 'char', 'builtin', 'inserted'], style: {color: '#9ac7ae'}},
    {types: ['operator', 'entity', 'url'], style: {color: '#b5b2a8'}},
    {types: ['atrule', 'attr-value', 'keyword'], style: {color: '#8cb2d9'}},
    {types: ['function', 'class-name'], style: {color: '#c2b3de'}},
    {types: ['regex', 'important', 'variable'], style: {color: '#d9a074'}},
  ],
};

interface CodeBlockProps {
  code: string;
  language?: string;
  label?: string;
}

export function CodeBlock({code, language = 'text', label}: CodeBlockProps) {
  const {theme} = useTheme();
  const [copied, setCopied] = useState(false);
  const trimmed = code.replace(/\n$/, '');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(trimmed);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="my-7 overflow-hidden border border-rule bg-surface dark:border-night-rule dark:bg-night-surface">
      <div className="flex items-center justify-between border-b border-rule px-4 py-2 dark:border-night-rule">
        <span className="font-mono text-[11px] text-ink-muted dark:text-night-muted">
          {label || language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-muted transition-colors hover:text-ink whitespace-nowrap shrink-0 dark:text-night-muted dark:hover:text-night-ink"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      <Highlight
        theme={theme === 'dark' ? darkEditorialTheme : lightEditorialTheme}
        code={trimmed}
        language={language}
      >
        {({className, style, tokens, getLineProps, getTokenProps}) => (
          <pre
            className={`${className} code-scroll overflow-x-auto px-4 py-4 font-mono text-[13px] leading-[1.65]`}
            style={{...style, backgroundColor: 'transparent', margin: 0}}
          >
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({line})}>
                {line.map((token, key) => (
                  <span key={key} {...getTokenProps({token})} />
                ))}
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
}
