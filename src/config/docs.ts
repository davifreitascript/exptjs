export const docs = [
  ['introduction','Introduction','Getting started'],
  ['installation','Installation','Getting started'],
  ['configuration','Configuration','Getting started'],
  ['components','Components','Essentials'],
  ['routing','Routing','Essentials'],
  ['build','Build','Essentials'],
  ['api','API reference','Reference'],
].map(([slug,title,group]) => ({slug,title,group,description:group,path:'/docs/'+slug}))
