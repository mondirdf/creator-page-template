# How to Create a New Creator Page

To create a new creator page, you only need to edit **one file**.

## 1) Open `data/creator.ts`

Update the creator information inside the exported object.

## 2) Change these fields

- `name`
- `bio`
- `avatar`
- `youtube`
- `instagram`
- `tiktok`

## 3) Replace the image in `/public`

Add your new avatar image file in the `public` folder.

Then set `avatar` in `data/creator.ts` to match that filename (example: `/new.png`).

## 4) Deploy to Vercel

Push your changes and deploy as usual on Vercel.

---

## Example

```ts
export const creator = {
  name: 'New Creator',
  bio: 'Short description',
  avatar: '/new.png',
  youtube: '...',
  instagram: '...',
  tiktok: '...'
};
```
