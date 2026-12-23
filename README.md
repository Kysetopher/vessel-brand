# @chris/brand: the Vessel logo

The logo of this system. It ships with the system. It stays out of `@chris/ui`
and `design-system`, which remain general and unbranded: they take the logo as an input.

| Export | What |
|---|---|
| `VesselAnimation` | The Vessel logo (a trine), animated (gsap): the rune ring and its rider turn once every 50 s; `state="pyramid-eye-open"` opens an eye in the centre. `currentColor`. |
| `VesselLogo` | The Vessel logo (a trine), still. `currentColor`. |
| `assets/vessel/*` | `vessel.svg`, `vessel-text.svg`, `vessel-black.png`, `vessel-white.png` |

The wordmark SVG (`vessel-text.svg`) reads "Vessel".

## Using it
Source package (TypeScript, like `@chris/ui`); peer deps `react`, `gsap`.
- **Apps built by Nix:** the build passes a checkout of this repo in as a source (`BRAND_DIR` for the greeter), as with the
  other companion repos; nothing is installed from npm.
- **Other private apps:** `"@chris/brand": "git+ssh://git@github.com/Kysetopher/brand.git#<commit>"`.
- **Never** import it from `@chris/ui`; an app that wants the brand adds it next to `@chris/ui`.

Note: a private repo protects the source. A logo shown in a hosted web page can still be seen (and saved) by its visitors.
