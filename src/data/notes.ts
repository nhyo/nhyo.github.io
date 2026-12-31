export const agenda = 'How can people stay in control when AI and automation help them write, teach and learn?'
export const topics = [
  {
    title: 'Human–AI collaboration',
    art: 'talk',
    question: 'When an AI says a phrase sounds like me, which sentences led it there?',
    body: 'A habit I like in a personal essay might be out of place in a lab report. I’m interested in how writers can inspect the examples behind a suggestion and decide when it applies.',
    built: 'Writing Lab checks each proposed writing habit against passages the writer chose. The writer decides which habits to keep.',
    next: 'Does seeing the original sentences change which suggestions writers accept?',
    related: 'writing'
  },
  {
    title: 'Interactive systems',
    art: 'interactive',
    question: 'How can a tool follow a plan and still leave room to improvise?',
    body: 'A question from a student can take a live coding lesson in an unexpected direction. I’m interested in how an instructor can pause, try an idea and return without losing their place.',
    built: 'Better Live Coding replays prepared edits one step at a time. The instructor can leave the script, then restore a checkpoint and continue.',
    next: 'Does an easy way back make instructors more willing to follow a student’s question?',
    related: 'code'
  }
]
export const alsoCurious = {
  title: 'Learning and memory',
  art: 'memory',
  question: 'Could a model reason better if it remembered less?',
  body: 'I’m also curious about how a model that learns continuously could forget incidental details while keeping the connections it needs to solve a new problem.'
}
export const notes:Record<string,string[][]> = {
  writing: [
    ['Where a suggestion comes from', 'Writing Lab starts with articles the writer chooses. The writer can group essays and technical notes separately, compare their sentence lengths and check a proposed writing habit against the original passages.'],
    ['What the writer decides', 'A pattern in old drafts is not necessarily a preference. Writers review the proposed habits and pick the examples they want to carry into a new draft. The local version keeps the article library on the writer’s computer.']
  ],
  code: [
    ['Preparing a lesson', 'An instructor can record edits as they work or turn Git commits into steps. A single step can span several files, so a change to an interface and the code behind it can be taught together.'],
    ['Taking a detour', 'During a presentation, Enter plays the next step. The instructor can pause to try a suggestion from the audience, then restore the checkpoint and continue. In practice mode, learners type the changes themselves and can ask for a hint.']
  ],
  map: [
    ['What counts as a good route?', 'On a cold day, a long stretch outside matters to me more than a small detour. The route planner connects indoor corridors, tunnels and skyways with outdoor footpaths. Walkers can set a limit on the longest outdoor stretch.'],
    ['Building another campus map', 'Campus Map Builder turns geographic data into the files the map and route planner use. It checks the connections between buildings. A separate example with two fictional buildings shows how the pieces fit together.'],
    ['Before you walk', 'Some connections are inferred from the data. Live door access, construction and weather can affect whether a suggested route is usable.']
  ]
}
