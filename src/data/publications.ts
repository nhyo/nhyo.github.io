// image is optional: a figure from the paper, saved in public/media.
export type Publication = {title:string,authors:string,venue:string,year:number,url?:string,image?:string}
// Selected publications, newest first. The site shows a short note while this list is empty.
export const publications:Publication[] = []
