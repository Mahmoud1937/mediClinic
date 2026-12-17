const assetPathPrefix = "../../../src/assets/appointments";
const imgDot = `${assetPathPrefix}/39fd61589d590f79.svg`;
const imgDot1 = `${assetPathPrefix}/96232c348fbbcb6a.svg`;
const imgIconCal = `${assetPathPrefix}/d6e0befc913ad5f4.svg`;
const imgIconClock = `${assetPathPrefix}/b7d91d18db0ace4a.svg`;
const imgIconSteth = `${assetPathPrefix}/c1e2a5b3a422a510.svg`;
const imgIconBuilding = `${assetPathPrefix}/d6b37c3bc0a629b4.svg`;
const imgIconWallet = `${assetPathPrefix}/ea31a99fe2c620ac.svg`;
const imgIconAlert = `${assetPathPrefix}/22384579f3a963d2.svg`;
const imgIconCal1 = `${assetPathPrefix}/a28530c3a8287310.svg`;
const imgIconMail = `${assetPathPrefix}/b21d043ef784f89d.svg`;
const imgLeadingIcon = `${assetPathPrefix}/d2f6357e204c700d.svg`;
const imgIconCheck = `${assetPathPrefix}/deb76c4bc8ebf348.svg`;
const imgIconBell = `${assetPathPrefix}/83c985d8a8b17ce5.svg`;
const imgIconActivity = `${assetPathPrefix}/52dc98d64e849821.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/8ebbd8642a33764c.svg`;
const imgIconClock1 = `${assetPathPrefix}/d17fd702e919bd94.svg`;
const imgDotWrap = `${assetPathPrefix}/2cc399ac338fee5d.svg`;
const imgIconArrow = `${assetPathPrefix}/ac531d6a024e325e.svg`;
const imgIconUsers = `${assetPathPrefix}/9c32a85274321b45.svg`;
const imgIconArrow1 = `${assetPathPrefix}/11c121c64eae7f20.svg`;
const imgIconList = `${assetPathPrefix}/8652b9f0c10eea50.svg`;

type AvatarProps = {
  className?: string;
  initials?: string;
  size?: "Small";
};

function Avatar({ className, initials = "SA", size = "Small" }: AvatarProps) {
  return (
    <div className={className || "bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] size-[30px]"} data-node-id="360:72">
      <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="360:73">
        {initials}
      </p>
    </div>
  );
}

type BadgeProps = {
  className?: string;
  label?: string;
  showDot?: boolean;
  tone?: "Neutral" | "Good";
};

function Badge({ className, label = "Status", showDot = true, tone = "Neutral" }: BadgeProps) {
  const isGood = tone === "Good";
  const isNeutral = tone === "Neutral";
  return (
    <div className={className || `content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] ${isGood ? "bg-[var(--good-w,#e6f5e9)]" : "bg-[var(--neu-w,#eef0f3)]"}`} id={isGood ? "node-360_58" : "node-360_52"}>
      {isNeutral && showDot && (
        <div className="relative shrink-0 size-[6px]" data-node-id="360:53" data-name="Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
        </div>
      )}
      {isNeutral && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:54">
          {label}
        </p>
      )}
      {isGood && showDot && (
        <div className="relative shrink-0 size-[6px]" data-node-id="360:59" data-name="Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot1} />
        </div>
      )}
      {isGood && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--good,#0b7a26)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:60">
          {label}
        </p>
      )}
    </div>
  );
}

export default function Page() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[28px] px-[32px] relative size-full" data-node-id="464:7893" data-name="Page">
      <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="464:7904" data-name="Hero">
        <div className="absolute h-[72px] left-[-1px] right-[-1px] top-[-1px]" data-node-id="464:7905" style={{ backgroundImage: "linear-gradient(174.7977620714357deg, rgb(58, 217, 233) 13.139%, rgb(3, 166, 243) 33.577%, rgb(0, 117, 208) 53.285%, rgb(0, 69, 213) 71.533%, rgb(0, 34, 201) 86.131%)" }} data-name="Banner" />
        <div className="content-stretch flex gap-[18px] items-start pb-[20px] pt-[38px] px-[22px] relative shrink-0 w-full" data-node-id="464:7906" data-name="Hero body">
          <div className="bg-[var(--pri-w,#e8f2ff)] border-4 border-[var(--surf,white)] border-solid content-stretch flex items-center justify-center relative rounded-[28px] shrink-0 size-[88px]" data-node-id="464:7907" data-name="Avatar">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.25] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="I464:7907;360:77">
              MA
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pt-[40px] relative" data-node-id="464:7909" data-name="Text">
            <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="464:7910" data-name="Name">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.25] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="464:7911">
                Mona Adel
              </p>
              <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Completed" tone="Good" />
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7912">
              MRN-010231 · 34 y · Female · Examination
            </p>
            <div className="content-center flex flex-wrap gap-[18px] items-center relative shrink-0 w-full" data-node-id="464:7913" data-name="Meta">
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:7914" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7915" data-name="Icon/cal">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7918">
                  Tue, Dec 15, 09:00 – 09:20
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:7919" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7920" data-name="Icon/clock">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7923">
                  20 min
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:7924" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7925" data-name="Icon/steth">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSteth} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7929">
                  Dr. Karim Nabil
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:7930" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7931" data-name="Icon/building">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBuilding} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7934">
                  Downtown
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:7935" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7936" data-name="Icon/wallet">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7940">
                  Self-pay
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex items-center pt-[40px] relative shrink-0 size-[100px]" data-node-id="464:7941" data-name="Actions" />
        </div>
        <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[8px] items-center px-[22px] py-[12px] relative shrink-0 w-full" data-node-id="464:7942" data-name="Hero foot">
          <div className="bg-[var(--crit-w,#fde8e8)] content-stretch flex gap-[6px] items-center px-[10px] py-[4px] relative rounded-[99px] shrink-0" data-node-id="464:7897" data-name="Chip · Allergy: Penicillin">
            <div className="relative shrink-0 size-[14px]" data-node-id="464:7898" data-name="Icon/alert">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconAlert} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--crit,#b42324)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7901">
              Allergy: Penicillin
            </p>
          </div>
          <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex items-center px-[10px] py-[4px] relative rounded-[99px] shrink-0" data-node-id="464:7902" data-name="Chip · Diabetes type 2">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7903">
              Diabetes type 2
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-node-id="464:7943" data-name="Split">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px relative" data-node-id="464:7944" data-name="Main">
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:7977" data-name="Card · Appointment details">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7978" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7979" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7980" data-name="Icon/cal">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal1} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7983" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:7984">
                  Appointment details
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7985">
                  What was booked, for whom and how.
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-center flex flex-wrap font-['Inter:Regular'] font-normal gap-[16px_20px] items-center not-italic relative shrink-0 w-full" data-node-id="464:7946" data-name="Key values">
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7947" data-name="Doctor">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7948">
                  Doctor
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7949">
                  Dr. Karim Nabil
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7950" data-name="Branch">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7951">
                  Branch
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7952">
                  Downtown
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7953" data-name="Scheduled">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7954">
                  Scheduled
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7955">
                  Tue, Dec 15, 09:00 – 09:20
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7956" data-name="Duration">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7957">
                  Duration
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7958">
                  20 min
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7959" data-name="Visit type">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7960">
                  Visit type
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7961">
                  Examination
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7962" data-name="Requested service">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7963">
                  Requested service
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7964">
                  Not provided
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7965" data-name="Booking source">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7966">
                  Booking source
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7967">
                  Reception
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7968" data-name="Payer">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7969">
                  Payer
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7970">
                  Self-pay
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7971" data-name="Created">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7972">
                  Created
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7973">
                  Dec 12, 2026, 14:02
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[660px]" data-node-id="464:7974" data-name="Notes">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7975">
                  Notes
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7976">
                  Not provided
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:8017" data-name="Card · Messages to the patient">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="464:8018" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8019" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8020" data-name="Icon/mail">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconMail} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8023" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:8024">
                  Messages to the patient
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8025">
                  Confirmations, reminders and changes sent for this appointment.
                </p>
              </div>
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="496:12890" data-name="Button · Send message">
                <div className="relative shrink-0 size-[16px]" data-node-id="I496:12890;359:40" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I496:12890;359:42">
                  Send message
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-full" data-node-id="464:7986" data-name="Messages">
              <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[12px] h-[69px] items-start relative shrink-0 w-full" data-node-id="464:7987" data-name="Message · Booking confirmed">
                <div className="bg-[var(--good-w,#e6f5e9)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" data-node-id="464:7988" data-name="Icon">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:7989" data-name="Icon/check">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="464:7991" data-name="Body">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="464:7992" data-name="Head">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7993">
                      Booking confirmed
                    </p>
                    <Badge className="bg-[var(--neu-w,#eef0f3)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="SMS" showDot={false} />
                    <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Sent" showDot={false} tone="Good" />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="464:8000">
                    To +20 100 555 0142 · Sent Dec 10, 12:30
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8001" data-name="Message · Reminder">
                <div className="bg-[var(--good-w,#e6f5e9)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" data-node-id="464:8002" data-name="Icon">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:8003" data-name="Icon/bell">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBell} />
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="464:8006" data-name="Body">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="464:8007" data-name="Head">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8008">
                      Reminder
                    </p>
                    <Badge className="bg-[var(--neu-w,#eef0f3)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="SMS" showDot={false} />
                    <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Sent" showDot={false} tone="Good" />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="464:8015">
                    To +20 100 555 0142 · Sent Dec 14, 09:00
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="464:8016">{`The recipient address is a snapshot. Editing the patient later doesn't change it.`}</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[400px]" data-node-id="464:7945" data-name="Side">
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:8026" data-name="Card · Visit">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8027" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8028" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8029" data-name="Icon/activity">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconActivity} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8031" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:8032">
                  Visit
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8033">
                  Created when the patient checked in.
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-full" data-node-id="464:7624" data-name="Visit">
              <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="464:7625" data-name="Badges">
                <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Completed" tone="Good" />
                <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="On time" showDot={false} tone="Good" />
              </div>
              <div className="[word-break:break-word] content-center flex flex-wrap font-['Inter:Regular'] font-normal gap-[16px_20px] items-center not-italic relative shrink-0 w-full" data-node-id="464:7632" data-name="Key values">
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[106px]" data-node-id="464:7633" data-name="Checked in">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7634">
                    Checked in
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7635">
                    Dec 15, 08:56
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[106px]" data-node-id="464:7636" data-name="Started">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7637">
                    Started
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7638">
                    Dec 15, 09:04
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[106px]" data-node-id="464:7639" data-name="Ended">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7640">
                    Ended
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7641">
                    Dec 15, 09:22
                  </p>
                </div>
              </div>
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="464:7642" data-name="Button · Open visit">
                <div className="relative shrink-0 size-[18px]" data-node-id="I464:7642;359:52" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I464:7642;359:54">
                  Open visit
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:8051" data-name="Card · Status history">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8052" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8053" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8054" data-name="Icon/clock">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock1} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8057" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:8058">
                  Status history
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8059">
                  2 changes
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="464:8034" data-name="Timeline">
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8035" data-name="Event">
                <div className="h-[16px] relative shrink-0 w-[12px]" data-node-id="464:8037" data-name="Dot wrap">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDotWrap} />
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative" data-node-id="464:8038" data-name="Body">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8039">
                    Confirmed
                  </p>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8040">
                    Dec 10, 12:30 · Rana Adel
                  </p>
                  <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex flex-col items-start px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="464:8041" data-name="Reason">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="464:8042">
                      Booked at reception
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8043" data-name="Event">
                <div className="h-[16px] relative shrink-0 w-[12px]" data-node-id="464:8045" data-name="Dot wrap">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDotWrap} />
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative" data-node-id="464:8046" data-name="Body">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8047">
                    Confirmed → Completed
                  </p>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8048">
                    Dec 15, 09:22 · Dr. Karim Nabil
                  </p>
                  <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex flex-col items-start px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="464:8049" data-name="Reason">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="464:8050">
                      Visit completed
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:8091" data-name="Card · Related">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8092" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8093" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8094" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow} />
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="464:8096" data-name="Title">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="464:8097">
                  Related
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="464:8060" data-name="Links">
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:8061" data-name="Link · Patient profile">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8062" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:8063" data-name="Icon/users">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUsers} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8067" data-name="Text">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:8068">
                    Patient profile
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8069">
                    Contacts, history and documents
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8070" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                </div>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:8072" data-name="Link · Doctor schedule">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8073" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:8074" data-name="Icon/cal">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal1} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8077" data-name="Text">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:8078">
                    Doctor schedule
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8079">
                    Working hours and leave
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8080" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                </div>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:8082" data-name="Link · All appointments">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8083" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:8084" data-name="Icon/list">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconList} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8086" data-name="Text">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:8087">
                    All appointments
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8088">
                    Back to the appointment list
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8089" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start left-[32px] overflow-clip pb-[20px] pt-[18px] px-[20px] rounded-[12px] top-[882px] w-[708px]" data-node-id="464:8117" data-name="Card · Change history">
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8118" data-name="Header">
          <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8119" data-name="Icon tile">
            <div className="relative shrink-0 size-[16px]" data-node-id="464:8120" data-name="Icon/list">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconList} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8122" data-name="Title">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:8123">
              Change history
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8124">
              Every change to this record, from the audit log.
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="464:8098" data-name="Changes">
          <div className="content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="464:8099" data-name="Change">
            <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="RA" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8102" data-name="Text">
              <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:8103">
                Appointment for Mona Adel on Dec 15, 09:00 booked
              </p>
              <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8104">
                Rana Adel · Dec 10, 12:30
              </p>
            </div>
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="464:8105" data-name="Change">
            <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="MH" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8108" data-name="Text">
              <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:8109">
                Mona Adel checked in
              </p>
              <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8110">
                Mai Hossam · Dec 15, 08:56
              </p>
            </div>
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="464:8111" data-name="Change">
            <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="KN" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8114" data-name="Text">
              <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:8115">
                Visit completed
              </p>
              <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8116">
                Dr. Karim Nabil · Dec 15, 09:22
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
