// Drop a portrait at src/assets/images/profile.jpg (or .png / .webp / .jpeg) and it appears automatically.
const found = import.meta.glob('../assets/images/profile.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export const profileImageUrl: string | undefined = Object.values(found)[0];
