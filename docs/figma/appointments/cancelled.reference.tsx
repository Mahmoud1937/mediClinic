const assetPathPrefix = "../../../src/assets/appointments";
const imgDot = `${assetPathPrefix}/39fd61589d590f79.svg`;
const imgDot1 = `${assetPathPrefix}/96232c348fbbcb6a.svg`;
const imgIconCal = `${assetPathPrefix}/d6e0befc913ad5f4.svg`;
const imgIconClock = `${assetPathPrefix}/b7d91d18db0ace4a.svg`;
const imgIconSteth = `${assetPathPrefix}/c1e2a5b3a422a510.svg`;
const imgIconBuilding = `${assetPathPrefix}/d6b37c3bc0a629b4.svg`;
const imgIconWallet = `${assetPathPrefix}/ea31a99fe2c620ac.svg`;
const imgIconCal1 = `${assetPathPrefix}/a28530c3a8287310.svg`;
const imgIconMail = `${assetPathPrefix}/b21d043ef784f89d.svg`;
const imgLeadingIcon = `${assetPathPrefix}/d2f6357e204c700d.svg`;
const imgIconCheck = `${assetPathPrefix}/deb76c4bc8ebf348.svg`;
const imgIconX = `${assetPathPrefix}/d11dca6a2a1d4a43.svg`;
const imgIconActivity = `${assetPathPrefix}/52dc98d64e849821.svg`;
const imgIconClock1 = `${assetPathPrefix}/d17fd702e919bd94.svg`;
const imgDotWrap = `${assetPathPrefix}/2cc399ac338fee5d.svg`;
const imgDotWrap1 = `${assetPathPrefix}/86581ad8e6602dac.svg`;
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
    <div className="content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[28px] px-[32px] relative size-full" data-node-id="464:8371" data-name="Page">
      <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="464:8376" data-name="Hero">
        <div className="absolute h-[72px] left-[-1px] right-[-1px] top-[-1px]" data-node-id="464:8377" style={{ backgroundImage: "linear-gradient(174.7977620714357deg, rgb(58, 217, 233) 13.139%, rgb(3, 166, 243) 33.577%, rgb(0, 117, 208) 53.285%, rgb(0, 69, 213) 71.533%, rgb(0, 34, 201) 86.131%)" }} data-name="Banner" />
        <div className="content-stretch flex gap-[18px] items-start pb-[20px] pt-[38px] px-[22px] relative shrink-0 w-full" data-node-id="464:8378" data-name="Hero body">
          <div className="bg-[var(--pri-w,#e8f2ff)] border-4 border-[var(--surf,white)] border-solid content-stretch flex items-center justify-center relative rounded-[28px] shrink-0 size-[88px]" data-node-id="464:8379" data-name="Avatar">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.25] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="I464:8379;360:77">
              ST
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pt-[40px] relative" data-node-id="464:8381" data-name="Text">
            <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="464:8382" data-name="Name">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.25] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="464:8383">
                Salma Tarek
              </p>
              <Badge className="bg-[var(--neu-w,#eef0f3)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Cancelled" />
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8384">
              MRN-010302 · 23 y · Female · Follow-up
            </p>
            <div className="content-center flex flex-wrap gap-[18px] items-center relative shrink-0 w-full" data-node-id="464:8385" data-name="Meta">
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:8386" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8387" data-name="Icon/cal">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8390">
                  Tue, Dec 15, 12:00 – 12:20
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:8391" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8392" data-name="Icon/clock">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8395">
                  20 min
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:8396" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8397" data-name="Icon/steth">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSteth} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8401">
                  Dr. Karim Nabil
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:8402" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8403" data-name="Icon/building">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBuilding} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8406">
                  Downtown
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:8407" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8408" data-name="Icon/wallet">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8412">
                  Self-pay
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex items-center pt-[40px] relative shrink-0 size-[100px]" data-node-id="464:8413" data-name="Actions" />
        </div>
        <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex items-center px-[22px] py-[12px] relative shrink-0 w-full" data-node-id="464:8414" data-name="Hero foot">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8375">
            No known allergies
          </p>
        </div>
      </div>
      <div className="content-stretch flex gap-[20px] h-[601px] items-start relative shrink-0 w-full" data-node-id="464:8415" data-name="Split">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px relative" data-node-id="464:8416" data-name="Main">
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:8449" data-name="Card · Appointment details">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8450" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8451" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8452" data-name="Icon/cal">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal1} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8455" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:8456">
                  Appointment details
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8457">
                  What was booked, for whom and how.
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] content-center flex flex-wrap font-['Inter:Regular'] font-normal gap-[16px_20px] items-center not-italic relative shrink-0 w-full" data-node-id="464:8418" data-name="Key values">
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:8419" data-name="Doctor">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8420">
                  Doctor
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:8421">
                  Dr. Karim Nabil
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:8422" data-name="Branch">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8423">
                  Branch
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:8424">
                  Downtown
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:8425" data-name="Scheduled">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8426">
                  Scheduled
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:8427">
                  Tue, Dec 15, 12:00 – 12:20
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:8428" data-name="Duration">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8429">
                  Duration
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:8430">
                  20 min
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:8431" data-name="Visit type">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8432">
                  Visit type
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:8433">
                  Follow-up
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:8434" data-name="Requested service">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8435">
                  Requested service
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:8436">
                  Not provided
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:8437" data-name="Booking source">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8438">
                  Booking source
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:8439">
                  Reception
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:8440" data-name="Payer">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8441">
                  Payer
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:8442">
                  Self-pay
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:8443" data-name="Created">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8444">
                  Created
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:8445">
                  Dec 12, 2026, 14:02
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[660px]" data-node-id="464:8446" data-name="Notes">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8447">
                  Notes
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:8448">
                  Not provided
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:8489" data-name="Card · Messages to the patient">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="464:8490" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8491" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8492" data-name="Icon/mail">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconMail} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8495" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:8496">
                  Messages to the patient
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8497">
                  Confirmations, reminders and changes sent for this appointment.
                </p>
              </div>
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="496:12896" data-name="Button · Send message">
                <div className="relative shrink-0 size-[16px]" data-node-id="I496:12896;359:40" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I496:12896;359:42">
                  Send message
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-full" data-node-id="464:8458" data-name="Messages">
              <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[12px] h-[63px] items-start relative shrink-0 w-full" data-node-id="464:8459" data-name="Message · Booking confirmed">
                <div className="bg-[var(--good-w,#e6f5e9)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" data-node-id="464:8460" data-name="Icon">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:8461" data-name="Icon/check">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="464:8463" data-name="Body">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="464:8464" data-name="Head">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8465">
                      Booking confirmed
                    </p>
                    <Badge className="bg-[var(--neu-w,#eef0f3)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="SMS" showDot={false} />
                    <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Sent" showDot={false} tone="Good" />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="464:8472">
                    To +20 109 238 5510 · Sent Dec 9, 16:40
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8473" data-name="Message · Cancellation">
                <div className="bg-[var(--good-w,#e6f5e9)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" data-node-id="464:8474" data-name="Icon">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:8475" data-name="Icon/x">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconX} />
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="464:8477" data-name="Body">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="464:8478" data-name="Head">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8479">
                      Cancellation
                    </p>
                    <Badge className="bg-[var(--neu-w,#eef0f3)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="SMS" showDot={false} />
                    <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Sent" showDot={false} tone="Good" />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:8486">
                    Your appointment on Tue, Dec 15 at 12:00 was cancelled. Call us to book a new time.
                  </p>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="464:8487">
                    To +20 109 238 5510 · Sent Dec 14, 10:05
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="464:8488">{`The recipient address is a snapshot. Editing the patient later doesn't change it.`}</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[400px]" data-node-id="464:8417" data-name="Side">
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:8499" data-name="Card · Visit">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8500" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8501" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8502" data-name="Icon/activity">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconActivity} />
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="464:8504" data-name="Title">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="464:8505">
                  Visit
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] w-full" data-node-id="464:8498">{`No visit. The patient didn't attend, which is expected for this status.`}</p>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:8523" data-name="Card · Status history">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8524" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8525" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8526" data-name="Icon/clock">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock1} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8529" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:8530">
                  Status history
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8531">
                  2 changes
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="464:8506" data-name="Timeline">
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8507" data-name="Event">
                <div className="h-[16px] relative shrink-0 w-[12px]" data-node-id="464:8509" data-name="Dot wrap">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDotWrap} />
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative" data-node-id="464:8510" data-name="Body">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8511">
                    Confirmed
                  </p>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8512">
                    Dec 9, 16:40 · Rana Adel
                  </p>
                  <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex flex-col items-start px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="464:8513" data-name="Reason">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="464:8514">
                      Booked at reception
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8515" data-name="Event">
                <div className="h-[16px] relative shrink-0 w-[12px]" data-node-id="464:8517" data-name="Dot wrap">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDotWrap1} />
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative" data-node-id="464:8518" data-name="Body">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:8519">
                    Confirmed → Cancelled
                  </p>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:8520">
                    Dec 14, 10:05 · Rana Adel
                  </p>
                  <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex flex-col items-start px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="464:8521" data-name="Reason">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="464:8522">
                      Patient called to cancel, travelling.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:8563" data-name="Card · Related">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8564" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8565" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8566" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow} />
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="464:8568" data-name="Title">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="464:8569">
                  Related
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="464:8532" data-name="Links">
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:8533" data-name="Link · Patient profile">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8534" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:8535" data-name="Icon/users">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUsers} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8539" data-name="Text">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:8540">
                    Patient profile
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8541">
                    Contacts, history and documents
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8542" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                </div>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:8544" data-name="Link · Doctor schedule">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8545" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:8546" data-name="Icon/cal">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal1} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8549" data-name="Text">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:8550">
                    Doctor schedule
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8551">
                    Working hours and leave
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8552" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                </div>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:8554" data-name="Link · All appointments">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8555" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:8556" data-name="Icon/list">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconList} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8558" data-name="Text">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:8559">
                    All appointments
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8560">
                    Back to the appointment list
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="464:8561" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-[708px]" data-node-id="464:8583" data-name="Card · Change history">
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:8584" data-name="Header">
          <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:8585" data-name="Icon tile">
            <div className="relative shrink-0 size-[16px]" data-node-id="464:8586" data-name="Icon/list">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconList} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8588" data-name="Title">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:8589">
              Change history
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8590">
              Every change to this record, from the audit log.
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="464:8570" data-name="Changes">
          <div className="content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="464:8571" data-name="Change">
            <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="RA" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8574" data-name="Text">
              <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:8575">
                Appointment for Salma Tarek on Dec 15, 12:00 booked
              </p>
              <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8576">
                Rana Adel · Dec 9, 16:40
              </p>
            </div>
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="464:8577" data-name="Change">
            <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="RA" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:8580" data-name="Text">
              <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:8581">
                Appointment cancelled · 1 pending reminder cancelled
              </p>
              <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:8582">
                Rana Adel · Dec 14, 10:05
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
