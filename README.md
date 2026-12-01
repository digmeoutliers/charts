# Dig Me Out(liers & Trends): charts

Code and curated data behind the interactive charts on [digmeoutliers.com](https://digmeoutliers.com).

## Material not covered by this repository's license

The files `src/data/genre_*.csv` and the genre chart page build on other people's work:

- The genre hierarchy (genre and super-genre names, and which sits inside which) is from [musicmap](https://musicmap.info/), © Kwinten Crauwels. It is not licensed under this repository's Creative Commons license. This project is not affiliated with or endorsed by musicmap.
- Genre and tag data are from [MusicBrainz](https://musicbrainz.org/) under CC BY-NC-SA 3.0. Tables built from them are shared under that license.

## Running it

This is an [Observable Framework](https://observablehq.com/framework/) app. To install the required dependencies, run:

```
npm install
```

Then, to start the local preview server, run:

```
npm run dev
```

Then visit <http://localhost:3000> to preview your app.

For more, see <https://observablehq.com/framework/getting-started>.

## Project structure

A typical Framework project looks like this:

```ini
.
├─ src
│  ├─ components
│  │  └─ timeline.js           # an importable module
│  ├─ data
│  │  ├─ launches.csv.js       # a data loader
│  │  └─ events.json           # a static data file
│  ├─ example-dashboard.md     # a page
│  ├─ example-report.md        # another page
│  └─ index.md                 # the home page
├─ .gitignore
├─ observablehq.config.js      # the app config file
├─ package.json
└─ README.md
```

**`src`** - This is the “source root,” where your source files live. Pages go here. Each page is a Markdown file. Observable Framework uses [file-based routing](https://observablehq.com/framework/project-structure#routing), which means that the name of the file controls where the page is served. You can create as many pages as you like. Use folders to organize your pages.

**`src/index.md`** - This is the home page for your app. You can have as many additional pages as you’d like, but you should always have a home page, too.

**`src/data`** - You can put [data loaders](https://observablehq.com/framework/data-loaders) or static data files anywhere in your source root, but we recommend putting them here.

**`src/components`** - You can put shared [JavaScript modules](https://observablehq.com/framework/imports) anywhere in your source root, but we recommend putting them here. This helps you pull code out of Markdown files and into JavaScript modules, making it easier to reuse code across pages, write tests and run linters, and even share code with vanilla web applications.

**`observablehq.config.js`** - This is the [app configuration](https://observablehq.com/framework/config) file, such as the pages and sections in the sidebar navigation, and the app’s title.

## Command reference

| Command           | Description                                              |
| ----------------- | -------------------------------------------------------- |
| `npm install`            | Install or reinstall dependencies                        |
| `npm run dev`        | Start local preview server                               |
| `npm run build`      | Build your static site, generating `./dist`              |
| `npm run deploy`     | Deploy your app to Observable                            |
| `npm run clean`      | Clear the local data loader cache                        |
| `npm run observable` | Run commands like `observable help`                      |

## License and credit

The charts, written content, and curated data files in this repository are shared under the
[Creative Commons Attribution-NonCommercial 4.0 International](LICENSE) license (CC BY-NC 4.0).

In plain terms: you're welcome to reuse and build on this work, **as long as you give credit and
don't use it commercially**. If you'd like to use it commercially, please get in touch first.

**Suggested credit:** "Dig Me Out(liers & Trends), digmeoutliers.com, CC BY-NC 4.0".

What this does *not* cover:
- KEXP's names, logos, and the original lists remain KEXP's. This project is independent and
  is not affiliated with or endorsed by KEXP.
- Artist and release names and IDs come from [MusicBrainz](https://musicbrainz.org), whose core
  data is available under its own open terms.
- The private pipeline and curation work behind these exports is not part of this repository.
