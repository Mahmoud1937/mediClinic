const sources=import.meta.glob('../../../assets/messages/*.svg',{eager:true,import:'default'})
const asset=name=>sources[`../../../assets/messages/${name}`]
export const messageAssets={"active":asset("5eedf83bfc8b144d.svg"),"settings":asset("aa5254714ed90776.svg"),"mail":asset("344f94bf96f29eb5.svg"),"send":asset("1cc072ad06dd7350.svg"),"pending":asset("fac47975c9d8338f.svg"),"sent":asset("080675345122bc72.svg"),"failed":asset("7c174cf8f02e3337.svg"),"cancelled":asset("97d9c997372b7d8c.svg")}
