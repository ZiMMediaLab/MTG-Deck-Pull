<p align="center">
  <img src="icons/icon-192.png" width="120" alt="Deck Pull icon">
</p>

<h1 align="center">Deck Pull</h1>

<p align="center">
  Pull a Magic: The Gathering deck from your collection, one card at a time.<br><br>
  <a href="https://zimmedialab.github.io/MTG-Deck-Pull/"><b>▶ Open the app</b></a>
</p>

<p align="center">
  <a href="https://zimmedialab.github.io/MTG-Deck-Pull/"><img src="docs/screenshot.jpg" alt="Deck Pull showing a commander card next to the deck list" width="760"></a>
</p>

---

Import a decklist, and Deck Pull shows each card in turn with its full art, mana cost, rules text, set and price, so you know exactly what to look for in your binders and boxes. Press **Found it** when the card is in your hand, and it moves on to the next one. When the whole deck is pulled, you get a celebration.

## Features

- **Import any decklist**: drop in a `.txt` file or paste the list. Lines look like `1 Sol Ring` or `26 Swamp`, and `*CMDR*` marks your commander.
- **Card view and deck list side by side**: the full card is on the left, and the list on the right shows color identity icons and your progress.
- **Back, Skip and Can't find it**: skipped cards come back around at the end, and missing cards go on a list you can copy or save at the finish.
- **Copy counters** for anything you need several of, like `3 of 26 Swamps found`.
- **Sort the list** as imported, by card type, by color, or A to Z.
- **Saves your place**, so you can close it and pick up later.
- **Keyboard shortcuts**: <kbd>Enter</kbd> found, <kbd>←</kbd> back, <kbd>→</kbd> skip, <kbd>M</kbd> missing.
- **Works offline** for cards you've already looked up.

## Install it on your phone

Deck Pull is a Progressive Web App (PWA), so you can install it like a regular app with no app store needed.

**iPhone or iPad:** open the [app link](https://zimmedialab.github.io/MTG-Deck-Pull/) in Safari, tap **Share**, then tap **Add to Home Screen**.

**Android:** open the [app link](https://zimmedialab.github.io/MTG-Deck-Pull/) in Chrome, then tap **Install Deck Pull**, or open the ⋮ menu and tap **Add to Home screen**.

**Desktop (Chrome or Edge):** click the install icon at the right end of the address bar.

<p align="center"><img src="docs/screenshot-phone.jpg" alt="Deck Pull on a phone" width="260"></p>

## Decklist format

```
1 Massacre Girl, Most Wanted *CMDR*
1 Sol Ring
1 Arcane Signet
26 Swamp
```

Set codes like `(MH3) 123` and blank or `//` comment lines are ignored.

## Credits

Card data and images come from [Scryfall](https://scryfall.com). Magic: The Gathering and its card images are © Wizards of the Coast. Deck Pull is an unofficial fan tool and isn't affiliated with or endorsed by Wizards of the Coast.
