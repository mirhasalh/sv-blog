import hljs from 'highlight.js/lib/core'
import html from 'highlight.js/lib/languages/xml'
import plaintext from 'highlight.js/lib/languages/plaintext'
import powershell from 'highlight.js/lib/languages/powershell'
import yaml from 'highlight.js/lib/languages/yaml'
import json from 'highlight.js/lib/languages/json'
import bash from 'highlight.js/lib/languages/bash'
import dart from 'highlight.js/lib/languages/dart'
import css from 'highlight.js/lib/languages/css'
import scss from 'highlight.js/lib/languages/scss'
import javascript from 'highlight.js/lib/languages/javascript'
import typescript from 'highlight.js/lib/languages/typescript'
import python from 'highlight.js/lib/languages/python'
// NOTE: Use HTML, XML for svelte while 'highlight.svelte' is troublesome.
// import svelte from 'highlight.svelte'

export class PostPageState {
  registerLanguages = () => {
    hljs.registerLanguage('html', html)
    hljs.registerLanguage('plaintext', plaintext)
    hljs.registerLanguage('powershell', powershell)
    hljs.registerLanguage('python', python)
    hljs.registerLanguage('yaml', yaml)
    hljs.registerLanguage('json', json)
    hljs.registerLanguage('bash', bash)
    hljs.registerLanguage('dart', dart)
    hljs.registerLanguage('css', css)
    hljs.registerLanguage('sass', scss)
    hljs.registerLanguage('javascript', javascript)
    hljs.registerLanguage('typescript', typescript)
  }

  highlightElement = (htmlElement: HTMLElement) => {
    htmlElement.querySelectorAll('pre code:not(.hljs)').forEach((block) => hljs.highlightElement(block as HTMLElement))
  }

  setLinkAttributes = (htmlElement: HTMLElement) => {
    htmlElement.querySelectorAll('p > a').forEach((linkEl) => {
      linkEl.setAttribute('target', '_blank')
      linkEl.setAttribute('rel', 'noopener noreferrer')
      linkEl.setAttribute('aria-describedby', 'open-in-new-tab')
    })
  }

  onTocItem = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      if (typeof element.focus === "function") {
        element.focus();
      }

      element.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      console.warn(`Element with id "${id}" not found.`)
    }
  }

  buildToc = (htmlElement: HTMLElement): App.TocItem[] => {
    let toc = <App.TocItem[]>[]

    const headings = [
      ...htmlElement.querySelectorAll('h1, h2, h3, h4, h5, h6')
    ] as HTMLHeadingElement[]

    const root: App.TocItem[] = []
    const stack: { level: number; node: App.TocItem }[] = []

    for (const heading of headings) {
      const level = Number(heading.tagName[1])
      const node: App.TocItem = {
        id: heading.id,
        text: heading.textContent?.trim() ?? '',
        children: []
      }

      while (stack.length && stack[stack.length - 1].level >= level) {
        stack.pop()
      }

      if (stack.length === 0) {
        root.push(node)
      } else {
        stack[stack.length - 1].node.children.push(node)
      }

      stack.push({ level, node })
    }

    toc = root
    return toc
  }
}
