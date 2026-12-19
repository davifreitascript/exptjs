import { useEffect, useRef } from 'react'
import { editor } from 'monaco-editor/editor/editor.api.js'
import 'monaco-editor/languages/definitions/javascript/register.js'
import Worker from 'monaco-editor/editor/editor.worker.js?worker'

Object.assign(window,{MonacoEnvironment:{getWorker:()=>new Worker()}})

export default function Editor({value,change}:{value:string;change:(s:string)=>void}) {
  const host=useRef<HTMLDivElement>(null)
  const initial=useRef(value)
  const callback=useRef(change)
  useEffect(()=>{callback.current=change},[change])
  useEffect(()=>{
    const root=document.documentElement
    const media=matchMedia('(prefers-color-scheme: light)')
    const theme=()=>root.dataset.theme==='light'||(root.dataset.theme==='system' && media.matches)?'vs':'vs-dark'
    const instance=editor.create(host.current!,{
      value:initial.current,language:'javascript',theme:theme(),ariaLabel:'ExptJS example',
      fontSize:14,lineHeight:24,fontFamily:'Geist Mono Variable, monospace',
      automaticLayout:true,minimap:{enabled:false},scrollBeyondLastLine:false,
      lineNumbersMinChars:3,padding:{top:20},wordWrap:'on',folding:false,
      tabFocusMode:true,tabSize:2,renderLineHighlight:'none',overviewRulerLanes:0,contextmenu:false
    })
    const sub=instance.onDidChangeModelContent(()=>callback.current(instance.getValue()))
    const update=()=>editor.setTheme(theme())
    const watch=new MutationObserver(update)
    watch.observe(root,{attributes:true,attributeFilter:['data-theme']})
    media.addEventListener('change',update)
    return ()=>{
      watch.disconnect()
      media.removeEventListener('change',update)
      sub.dispose()
      const model=instance.getModel()
      instance.dispose()
      model?.dispose()
    }
  },[])
  return <div className="min-h-0 flex-1 overflow-hidden" ref={host}/>
}
