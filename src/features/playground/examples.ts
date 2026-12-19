export const examples = [
  {name:'Counter',label:'Books read',color:'#ff7026',initial:3,step:1},
  {name:'Progress',label:'Reading goal',color:'#a78bfa',initial:40,step:10},
  {name:'Rating',label:'Rate this book',color:'#f7ad35',initial:4,step:1}
]
export function source(item:typeof examples[number]) {
  return `import { ${item.name} } from 'expt/ui'

export default function App() {
  return (
    <${item.name}
      label="${item.label}"
      color="${item.color}"
      initial={${item.initial}}
      step={${item.step}}
    />
  )
}`
}

