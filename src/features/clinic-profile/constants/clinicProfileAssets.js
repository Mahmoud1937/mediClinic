const assets = import.meta.glob('../../../assets/clinic-profile/*.svg', { eager: true, import: 'default' })
const asset = name => assets[`../../../assets/clinic-profile/${name}`]
export const profileAssets = {
  goodDot: asset("96232c348fbbcb6a.svg"),
  warnDot: asset("d894df53aaaf9291.svg"),
  critDot: asset("409ff3303fd0321c.svg"),
  tag: asset("d6c1de1b3ce41eb8.svg"),
  phone: asset("5d5e9a0848512568.svg"),
  building: asset("d6b37c3bc0a629b4.svg"),
  buildingTile: asset("7cc44bbf9c8722d6.svg"),
  edit: asset("bfe1d48d6d402a11.svg"),
  info: asset("5ea57412de793c04.svg"),
  list: asset("8652b9f0c10eea50.svg"),
  close: asset("ef8ea5b207a8fba3.svg"),
  upload: asset("b0c8620b416fbc3b.svg"),
  critical: asset("aec966e3a3bd2842.svg"),
  warn: asset("0b9ffbc514f7df07.svg"),
  brand: asset("dd0a652310ba9495.svg")
}
export const profileNavigationAssets = {
  profile: asset('6e995406281f4396.svg'), branches: asset('21def856093d1d2f.svg'),
  accounts: asset('bfd0622e621a5f96.svg'), staff: asset('09ad250137d884b5.svg'),
  roles: asset('5e5ef77b29402417.svg'), doctors: asset('b88d4b9d0075f318.svg'),
  specialties: asset('b9bb5c24563e7de3.svg'), audit: asset('beb338ee0524751b.svg'),
  schedules: asset('9d223e5416121101.svg'), 'visit-types': asset('5b26f034ba9b5e6c.svg'),
  services: asset('8789a9e4d473423c.svg'), hours: asset('73a1d47447cb0e98.svg'),
  booking: asset('bdc07f71a5625fb1.svg'), insurance: asset('4b345c5f020c9081.svg'),
}
