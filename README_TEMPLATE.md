# How to Customize Social Links

## 1) How to add a new social platform

Open `data/creator.ts` and add a new item inside the `socials` array.

```ts
socials: [
  {
    name: 'Twitter',
    url: 'https://twitter.com/...',
    icon: 'twitter'
  }
]
```

## 2) How to remove a platform

Simply delete that platform object from the `socials` array in `data/creator.ts`.

## 3) Available icons

- `youtube`
- `instagram`
- `tiktok`
- `twitter`

## 4) Important note

Do not edit components. Only edit `data/creator.ts`.
