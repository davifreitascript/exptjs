export const posts = [
  {
    path:'/blog/reading-state', title:'Who owns the reading count?', category:'Components', date:'Dec 12, 2026',
    description:'A second book exposes a subtle problem in a perfectly good counter.',
    sections:[
      ['Start with one book','A button on a book cover toggles between Read and Unread. A local boolean is enough. Each card can keep its own value, and removing the card removes the only place that cares about it.'],
      ['Add a shelf total','Now put a total above the shelf. You could increment it every time a reader checks a book and decrement it when they undo the action. Try deleting a checked book, though. The total stays at one while the shelf is empty. Every new way to edit the shelf adds another place to keep those numbers in sync.'],
      ['Put the facts in one place','Give the parent a list of books with stable IDs and a read flag. Each card receives its flag and sends its ID back when clicked. The total is the number of flagged entries in the list. Deletion now updates both views through the same change.'],
      ['Test the boundary','Mark two books as read, reorder them and remove one. The remaining book should still be marked, and the total should be one. If the mark moved to a different title, check whether the list uses positions as IDs.']
    ], link:'/docs/components', action:'Read the components guide'
  },
  {
    path:'/blog/bookmarks', title:'Designing a URL worth saving',category:'Routing',date:'Nov 20, 2026',
    description:'What happens when a reader opens a bookmark six months later?',
    sections:[
      ['A link leaves the app','Imagine sending a friend a link to the third book in your collection. A path like /books/3/ works until the collection changes order. A durable link identifies the book independently of its place on the shelf.'],
      ['Choose a stable slug','Give the book a short identifier such as odyssey. Keep it in the data alongside the display title. An editor can then change the title to The Odyssey without breaking /books/odyssey/. For two editions, include an edition key in each slug.'],
      ['Check the published path','The route file captures the slug, while the static build needs a list of all the slugs it should publish. A page that works through client navigation can still fail on a fresh request if its output file is missing.'],
      ['Try a cold visit','Copy the nested address into a new tab. Refresh it. Check that its cover image resolves under the configured base. Finally, try a missing slug and make sure the reader can return to the collection.']
    ], link:'/docs/routing', action:'Explore file routing'
  },
  {
    path:'/blog/motion',title:'When the logo stands still',category:'Design',date:'Oct 8, 2026',
    description:'How the folded X keeps its shape across the header, the hero and reduced motion.',
    sections:[
      ['Design at the smallest size','At favicon scale the narrow gap between the folds nearly disappears. The small mark uses a solid silhouette. The larger version restores the overlap with orange facets and a darker lower edge.'],
      ['Give movement a purpose','In the home page hero, the front ribbon and the rear fold approach from opposite directions. Their arrival explains which surface crosses over the other. Once the pieces settle, the logo waits for the pointer.'],
      ['Keep a still version','The SVG shares the same proportions as the 3D model. It can occupy the same square while the scene loads. With reduced motion enabled, the SVG stays in place and the page skips the animated entrance.'],
      ['Review it in context','Try both themes, then narrow the window until the logo moves above the headline. Check that the words and links remain readable without waiting for the animation to finish.']
    ], link:'/', action:'See the home page'
  }
]
