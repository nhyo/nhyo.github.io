export const profile = {
  // Set file to a filename in public/media. An empty value shows the light and dark illustrations.
  portrait:{file:'',alt:'Qiwen Pang',position:'50% 40%'},
  name:'Qiwen Pang',
  email:'pang0161@umn.edu',
  github:'https://github.com/nhyo',
  linkedin:'https://www.linkedin.com/in/qiwen-pang-9388a2459/',
  // Google Scholar's front page for now. Replace it with the profile address once there is one.
  scholar:'https://scholar.google.com/',
  university:'University of Minnesota Twin Cities',
  affiliation:'Computer Science',
  contact:'https://github.com/nhyo/nhyo/discussions',
}
export const projects = [
  {id:'writing',slug:'writing-lab',name:'Writing Lab',category:'Human–AI collaboration',
   question:'How can writers see where an AI’s style suggestion comes from?',
   intro:'I want a draft to sound like me after an AI edits it. Writing Lab lets writers trace a suggested writing habit back to their own sentences and decide whether to keep it.',
   brief:'A writing workspace where writers check AI suggestions against their own sentences and choose which habits to keep.',
   note:'The browser demo uses fictional articles and simulated model replies by default.',
   alt:'Writing Lab shows sentence lengths and writing patterns from a selection of essays.',
   caption:'Comparing sentence lengths across five sample essays.',
   links:[['Live demo','https://writing-lab-liart.vercel.app/en/'],['Code','https://github.com/nhyo/writing-lab']]},
  {id:'code',slug:'better-live-coding',name:'Better Live Coding',category:'Computing education',
   question:'How can a presenter follow a plan and still take a detour?',
   intro:'When I’m explaining code, I’d rather focus on the next idea than the next keystroke. This VS Code extension lets presenters replay edits one step at a time and gives learners hints as they practice.',
   brief:'A VS Code extension for recording a coding demo, replaying edits at the presenter’s pace and letting learners practice each step.',
   alt:'A VS Code editor replays a coding demo with a log of completed steps.',
   caption:'Replaying a web development demo in VS Code.',
   note:'Silent screen recording from the extension repository. Pressing Enter plays the next edit and the output panel logs each step.',
   links:[['Watch demo','#video'],['Code','https://github.com/nhyo/better-live-coding'],['Download','https://github.com/nhyo/better-live-coding/releases/latest']]},
  {id:'map',slug:'campus-navigation',name:'Campus Navigation',category:'Maps and routing',
   question:'What makes a good walking route in a Minnesota winter?',
   intro:'In a Minnesota winter, I’ll walk a little farther to stay indoors. I built a campus map that favors Gopher Way tunnels and skyways, then turned the data pipeline into a toolkit for other campuses.',
   brief:'A walking map that favors tunnels and skyways in Minnesota winters, plus a toolkit for building maps of other campuses.',
   alt:'UMN Campus Explorer showing a walking route between Keller Hall and Coffman Memorial Union.',
   caption:'A route from Keller Hall to Coffman Memorial Union.',
   note:'Map data © OpenStreetMap contributors and the University of Minnesota.',
   links:[['Live map','https://umn-campus-map.vercel.app/#from=01-165&to=01-064'],['Code','https://github.com/nhyo/umn-campus-map'],['Builder','https://github.com/nhyo/campus-map-builder']]}
]
export type Project = typeof projects[number]


