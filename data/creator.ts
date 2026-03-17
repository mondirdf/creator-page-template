export const creator = {
  name: 'EL DIM',
  username: '@el_dim',
  bio: 'Explaining science and history through powerful stories.',
  avatar: '/eldim.svg',
  socials: [
    {
      name: 'YouTube',
      url: 'https://youtube.com/@el_dim',
      icon: 'youtube'
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/eldim_1',
      icon: 'instagram'
    },
    {
      name: 'TikTok',
      url: 'https://tiktok.com/@thedim111',
      icon: 'tiktok'
    }
  ],
  subscribers: '39.6K',
  category: 'Science & History Storyteller'
};

export function getSocialUrl(icon: string) {
  return creator.socials.find((social) => social.icon === icon)?.url ?? '';
}
