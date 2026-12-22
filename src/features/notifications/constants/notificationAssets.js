const sources=import.meta.glob('../../../assets/notifications/*.svg',{eager:true,import:'default'})
const asset=name=>sources[`../../../assets/notifications/${name}`]
export const notificationAssets={"active":asset("d2c2dd879ef2cfdd.svg"),"online":asset("a28530c3a8287310.svg"),"payment":asset("fa138c68891d07d1.svg"),"insurance":asset("f34c17b94263db7a.svg"),"cancelled":asset("b8319c5847864efc.svg"),"rescheduled":asset("d1b3bb68dd8d79b8.svg"),"failed":asset("b21d043ef784f89d.svg"),"unavailable":asset("d17fd702e919bd94.svg")}
