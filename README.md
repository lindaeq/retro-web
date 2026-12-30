personal portfolio

> setup instructions:
> ```bash
> npm install
> npm run dev
> ```
> then open http://localhost:3000

project folder layout:
```text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── Desk.tsx
│   ├── Nav.tsx
│   ├── FileIcons.tsx
│   ├── Monitor.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Resume.tsx
│   ├── Design.tsx
│   ├── Misc.tsx
│   ├── Contact.tsx
│   ├── DeskWidgets.tsx
│   ├── MusicPlayer.tsx
│   └── Equalizer.tsx
├── hooks/
│   ├── useChiptune.ts
│   └── useDragItems.ts
└── lib/
    ├── desk.ts
    └── sx.ts
public/
```

additional notes
| **File / Folder** | **Description** |
|---|---|
| `src/` | |
| &nbsp;&nbsp;&nbsp;&nbsp;`app/` | |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`layout.tsx` | loads fonts via next/font |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`page.tsx` | renders `<Desk />` |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`globals.css` | all the desk styling |
| &nbsp;&nbsp;&nbsp;&nbsp;`components/` | |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`Desk.tsx` | page shell |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`Nav.tsx` | menubar & camera plate |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`FileIcons.tsx` | left-hand file icons |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`Monitor.tsx` | the beige monitor & finder-style window |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`About.tsx` | typing tagline & the "say hello" popup |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`Projects.tsx` | project data & grid |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`Experience.tsx` | experience data & timeline |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`Resume.tsx` | resume.pdf viewer |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`Design.tsx` | design data & hobbies |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`Misc.tsx` | music page |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`Contact.tsx` | links |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`DeskWidgets.tsx` | draggable right-hand items |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`MusicPlayer.tsx` | LCD, buttons, track list |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`Equalizer.tsx` | bouncing level meter |
| &nbsp;&nbsp;&nbsp;&nbsp;`hooks/` | |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`useChiptune.ts` | web-audio chiptune player & camera shutter click |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`useDragItems.ts` | drag & clamp logic for the right-hand widgets |
| &nbsp;&nbsp;&nbsp;&nbsp;`lib/` | |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`desk.ts` | screen ids, titles, nav order, contact links |
| &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;`sx.ts` | tiny helper: sx → React style object |
| `public/` | project / design images, resume.pdf, about-photo.png |
