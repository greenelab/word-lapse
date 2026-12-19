# Word Lapse interactive archive

This branch serves [the project site](https://greenelab.github.io/word-lapse/).
The [original application](https://github.com/greenelab/word-lapse/tree/main)
is on `main`. The public search retired on December 16, 2026.

## Run the saved example

Open `index.html`, or serve this directory locally with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Visit <http://127.0.0.1:8000/>. The page uses local fonts, code, figures
and data. It ignores saved search parameters and makes no API calls.
Each control works with the keyboard. Reduced motion advances one year per
press. If JavaScript is off, the figure and rankings remain available.

## Reproduce and check the replay

Run `python3 verify.py` to check the original files, local links and
bundled data. Run `python3 verify.py --build` to regenerate
`assets/pandemic.js` from the local TSV and SVG. No package installation,
network access or model weights are needed.

- The [original rankings](https://github.com/greenelab/biovectors/blob/1e3f49bdff86467dfe76816db3bdb78341ee2095/multi_model_revamp/output/figure_data_and_figures/neighbor_tables/pandemic_neighbors_2019-2020.tsv)
  cover 2000–2021 despite the filename. The trajectory uses the first five
  entries in each row. The comparison uses all ten archived results per
  year and compares original identifiers before shortening labels.
  The historical app compared up to 25. See the [data license](assets/biovectors-license.txt).
- The frequency profile preserves the relative positions of the 22 dots
  in the [authors’ chart](https://github.com/greenelab/word_lapse_manuscript/blob/96d2b98fd59ebcef7499a0a8f0826617389588ce/content/images/figure-pieces/word-lapse-frequency.svg).
  These heights cannot be interpreted as absolute counts. The highlighted
  2019–2020 change in context comes from the paper.
- The [source figure](https://github.com/greenelab/word_lapse_manuscript/blob/96d2b98fd59ebcef7499a0a8f0826617389588ce/content/images/Figure_4.png)
  is Figure 5 of [Nicholson et al., BioData Mining (2023)](https://doi.org/10.1186/s13040-023-00332-2).
  The original image is included unchanged. The replay adapts its three
  panels and adds local controls. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- The existing Word Lapse wordmark and website icons are retained under the
  [project license](assets/word-lapse-license.txt). The Latin WOFF2 files are
  from Fontsource 5.3.1, [Righteous](assets/righteous-license.txt) and
  [Quicksand](assets/quicksand-license.txt).

## Restoring the original application

See the **Restore the original application** section of `index.html` for
the pinned checkout, Git LFS, backend, Redis, worker and React setup.
The full model data lives in [a separate repository](https://github.com/greenelab/word-lapse-models).
Restoring the historical stack is independent of publishing this replay.

## Publication

The existing Pages source is the root of `gh-pages`. Merging into this
branch updates the live site. No change to `main`, deployment credentials,
DNS or the old API is needed. Keep the prior sunset notice commit for
rollback. After publishing, verify the project URL, example playback,
year comparison and data downloads.
