// Newest first. To add a link, repeat part of the text as the label. Paths start from the home page.
export type News = {date:string,text:string,link?:{label:string,href:string}}
export const news:News[] = [
  {date:'2026-09',text:'Started my master’s in computer science at the University of Minnesota Twin Cities.'}
]
