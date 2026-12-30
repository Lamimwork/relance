# Relance

[![relance](https://img.shields.io/badge/relance-0f766e)](https://github.com/topics/relance)
[![data-visualization](https://img.shields.io/badge/data--visualization-0f766e)](https://github.com/topics/data-visualization)
[![canvas](https://img.shields.io/badge/canvas-0f766e)](https://github.com/topics/canvas)
[![vanilla-js](https://img.shields.io/badge/vanilla--js-0f766e)](https://github.com/topics/vanilla-js)
[![single-file](https://img.shields.io/badge/single--file-0f766e)](https://github.com/topics/single-file)
[![isometric](https://img.shields.io/badge/isometric-0f766e)](https://github.com/topics/isometric)
[![solar-system](https://img.shields.io/badge/solar--system-0f766e)](https://github.com/topics/solar-system)
[![screensaver](https://img.shields.io/badge/screensaver-0f766e)](https://github.com/topics/screensaver)
[![project-management](https://img.shields.io/badge/project--management-0f766e)](https://github.com/topics/project-management)

Relance is a study of obeya, the visual management room, kept up to date by AI assistants: to see at a glance what is moving, what is stuck and who has it, without having to ask. Each person's assistant updates that person's part, so nobody fills in a board by hand. It is meant for following a team's work and for aligning, at a distance, tasks that involve several people, sectors or teams. The name is Portuguese for "a glance". Here, one communications department is seen in two ways.

| Folder | What it is |
| --- | --- |
| `campus/` | **A Glance at Earth**, the isometric campus: one island per area, with its task board and its board of what is already done, the people, and what one area sends to another. |
| `panorama/` | **A Glance from Orbit**, the 3D panorama: the same department as a solar system, with the team around a star, the areas as planets grouped by sector, the tasks as satellites, each project as a space station with threads to its tasks, and threads linking the areas. |
| `data/` | `example.json`, the example data. |
| `adapt/` | To see your own work in the panorama: the guide you hand to an AI assistant and the checker for the data file. |
| `screensaver/` | The panorama as a Windows screensaver. |

Each page is a single HTML file, drawn on canvas, with no library. To see one, open the `index.html` of its folder in a browser.

Live: [A Glance at Earth](https://lamimwork.github.io/relance/campus/) and [A Glance from Orbit](https://lamimwork.github.io/relance/panorama/).

## One project, three pieces

Relance is this repository and [relance-desk](https://github.com/Lamimwork/relance-desk): one project with one goal. Each piece is a glance at the work from a different distance (Earth, Orbit and Desk, for short):

| Piece | Where | Its part |
| --- | --- | --- |
| A Glance at Earth | `campus/` | The team's room: you go in to see what each area has on its boards, who is where and what one area sends to another. |
| A Glance from Orbit | `panorama/` | The view from far away: everything at once. It also runs as a screensaver. |
| A Glance at my Desk | [its own repository](https://github.com/Lamimwork/relance-desk) | The panel on the desk: what needs you right now. |

## Use the panorama with your own data

The panorama opens with an example department. To see yours in its place, there are three steps:

1. **Tour the example.** Drag to turn, click a planet, scroll to dive in. The **P** key starts the tour: the scene moves on its own from system to system and shows the lists of each one.
2. **Build your file.** Hand [`adapt/guide.txt`](adapt/guide.txt) to your AI assistant, in the folder where your work files are (spreadsheets, task lists, notes, whatever there is). It reads a few of them, suggests how your work is organized, corrects the suggestion with you and writes `my-data.json`.
3. **Bring the file to the page.** Drag the `.json` onto the panorama, or use **More → Load my file**. The page checks the file and, if something is wrong, lists the problems for you to hand back to the assistant.

The file is kept only in your browser. The page sends nothing anywhere, and **More → Back to the example** deletes it.

With Node.js installed, you can check the file beforehand, with the same rules as the page:

```
node adapt/check.mjs my-data.json
```

If you copy this repository to keep your own work in it, keep `my-data.json` out of it: the `.gitignore` already ignores files with that name.

## In Portuguese

The pages are written in English and can also show in Portuguese: add `?lang=pt` to the address, or put `"lang": "pt"` in your data file. The names and texts in your data are shown as you wrote them either way.

## Screensaver

The tour also works as a Windows screensaver, with the example or with your data. The instructions are in [`screensaver/`](screensaver/README.md).

## Data

Everything here is made up: the organization is the "Example NGO", and the people, the tasks and the dates do not exist. Real data never goes into this repository.

The model:

- `nodes`: sectors, areas, projects, items, people and systems. Each area belongs to a sector and each item to an area (`g`); an item has a state (`e`): `running`, `building`, `blocked`, `done` or `note`. A project crosses the areas: its items point to it (`p`).
- `links`: `feeds` (one area sends something to another), `blocks` (one task holds another up) and `depends` (who has the task).
- `today`, `where` and `done`: where to start, where each person is and what has already been done in each area. Only the campus uses them.
- `core` and `dates`: the central point of the map and the coming dates. Only the panorama uses them.
- `lang`: `"pt"` shows the page in Portuguese; without it, English.

Each HTML file carries an embedded copy of the example, so it opens on its own. The campus still carries the earlier version of it, without sectors, in which an area is a `project`; it will move to this model later. The format, field by field, is in [`adapt/guide.txt`](adapt/guide.txt).

## License

MIT. The text is in `LICENSE`.
