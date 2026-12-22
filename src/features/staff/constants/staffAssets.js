const sources=import.meta.glob('../../../assets/staff/*.svg',{eager:true,import:'default'})
const asset=name=>sources[`../../../assets/staff/${name}`]
export const staffAssets={
  reset:asset("imgLeadingIcon1.svg"),
  shield:asset("imgIcon26.svg"),
  users:asset("imgIcon27.svg"),
  people:asset("imgIcon27.svg"),
  doctor:asset("imgIcon28.svg"),
  pin:asset("imgIconPin1.svg"),
  pinLarge:asset("imgIconPin1.svg"),
  key:asset("imgIconKey.svg"),
  keyLarge:asset("imgIconKey1.svg"),
  calendar:asset("imgIconCal.svg"),
  account:asset("imgIconUser.svg"),
  shieldSmall:asset("imgIconShield.svg"),
  shieldLarge:asset("imgIcon26.svg"),
  heroShield:asset("imgIcon26.svg"),
}