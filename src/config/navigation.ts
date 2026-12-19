import { docs } from './docs.ts'
export const pages = [
  {path:'/docs', title:'Docs', description:'Explore the framework, from installation to your first component.'},
  {path:'/playground', title:'Playground', description:'Experiment with components in a live editor.'},
  {path:'/blog', title:'Blog', description:'Articles about the ideas behind ExptJS.'},
  {path:'/changelog', title:'Changelog', description:'Follow releases and changes to the framework.'},
  {path:'/showcase', title:'Showcase', description:'Explore example projects built with ExptJS.'},
  {path:'/about', title:'About', description:'ExptJS is a fictional JavaScript framework created as a frontend portfolio project.'},
]
export const links = [{path:'/', title:'Home', description:'Experimental JavaScript'}, ...pages, ...docs]
