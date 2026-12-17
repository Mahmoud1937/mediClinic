const assetPathPrefix = "../../../src/assets/appointments";
const imgDot = `${assetPathPrefix}/39fd61589d590f79.svg`;
const imgDot1 = `${assetPathPrefix}/c9ca50dfbd23dfb3.svg`;
const imgDot2 = `${assetPathPrefix}/96232c348fbbcb6a.svg`;
const imgDot3 = `${assetPathPrefix}/d894df53aaaf9291.svg`;
const imgIcon = `${assetPathPrefix}/0b9ffbc514f7df07.svg`;
const imgIconCal = `${assetPathPrefix}/d6e0befc913ad5f4.svg`;
const imgIconClock = `${assetPathPrefix}/b7d91d18db0ace4a.svg`;
const imgIconSteth = `${assetPathPrefix}/c1e2a5b3a422a510.svg`;
const imgIconBuilding = `${assetPathPrefix}/d6b37c3bc0a629b4.svg`;
const imgIconUmbrella = `${assetPathPrefix}/35080fa1db48a2a9.svg`;
const imgLeadingIcon = `${assetPathPrefix}/036617a496b289f3.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/e198b458d52a4b47.svg`;
const imgLeadingIcon2 = `${assetPathPrefix}/39d19035b185c489.svg`;
const imgIconCal1 = `${assetPathPrefix}/a28530c3a8287310.svg`;
const imgIconMail = `${assetPathPrefix}/b21d043ef784f89d.svg`;
const imgLeadingIcon3 = `${assetPathPrefix}/d2f6357e204c700d.svg`;
const imgIconCheck = `${assetPathPrefix}/deb76c4bc8ebf348.svg`;
const imgIconBell = `${assetPathPrefix}/e4ad2ff7b614fc45.svg`;
const imgIconActivity = `${assetPathPrefix}/52dc98d64e849821.svg`;
const imgIconClock1 = `${assetPathPrefix}/d17fd702e919bd94.svg`;
const imgDotWrap = `${assetPathPrefix}/2cc399ac338fee5d.svg`;
const imgDotWrap1 = `${assetPathPrefix}/351de0aff7058bae.svg`;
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
  tone?: "Neutral" | "Info" | "Good" | "Warn";
};

function Badge({ className, label = "Status", showDot = true, tone = "Neutral" }: BadgeProps) {
  const isGood = tone === "Good";
  const isInfo = tone === "Info";
  const isNeutral = tone === "Neutral";
  const isWarn = tone === "Warn";
  return (
    <div className={className || `content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] ${isWarn ? "bg-[var(--warn-w,#fff4d9)]" : isGood ? "bg-[var(--good-w,#e6f5e9)]" : isInfo ? "bg-[var(--pri-w,#e8f2ff)]" : "bg-[var(--neu-w,#eef0f3)]"}`} id={isWarn ? "node-360_61" : isGood ? "node-360_58" : isInfo ? "node-360_55" : "node-360_52"}>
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
      {isInfo && showDot && (
        <div className="relative shrink-0 size-[6px]" data-node-id="360:56" data-name="Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot1} />
        </div>
      )}
      {isInfo && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:57">
          {label}
        </p>
      )}
      {isGood && showDot && (
        <div className="relative shrink-0 size-[6px]" data-node-id="360:59" data-name="Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot2} />
        </div>
      )}
      {isGood && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--good,#0b7a26)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:60">
          {label}
        </p>
      )}
      {isWarn && showDot && (
        <div className="relative shrink-0 size-[6px]" data-node-id="360:62" data-name="Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot3} />
        </div>
      )}
      {isWarn && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--warn,#8a5a00)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:63">
          {label}
        </p>
      )}
    </div>
  );
}

type AlertProps = {
  className?: string;
  description?: string;
  showTitle?: boolean;
  title?: string;
  tone?: "Warn";
};

function Alert({ className, description = "Short explanation of what happened and what to do next.", showTitle = true, title = "Alert title", tone = "Warn" }: AlertProps) {
  return (
    <div className={className || "bg-[var(--warn-w,#fff4d9)] border border-[var(--warn,#8a5a0059)] border-solid content-stretch flex gap-[12px] items-start px-[14px] py-[12px] relative rounded-[var(--r-md,10px)] w-[480px]"} data-node-id="361:93">
      <div className="relative shrink-0 size-[18px]" data-node-id="361:94" data-name="Icon">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="361:97" data-name="Body">
        {showTitle && (
          <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 w-full" data-node-id="361:98">
            {title}
          </p>
        )}
        <p className="font-['Inter:Regular'] font-normal relative shrink-0 w-full" data-node-id="361:99">
          {description}
        </p>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[28px] px-[32px] relative size-full" data-node-id="464:7392" data-name="Page">
      <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="464:7397" data-name="Hero">
        <div className="absolute h-[72px] left-[-1px] right-[-1px] top-[-1px]" data-node-id="464:7398" style={{ backgroundImage: "linear-gradient(174.7977620714357deg, rgb(58, 217, 233) 13.139%, rgb(3, 166, 243) 33.577%, rgb(0, 117, 208) 53.285%, rgb(0, 69, 213) 71.533%, rgb(0, 34, 201) 86.131%)" }} data-name="Banner" />
        <div className="content-stretch flex gap-[18px] items-start pb-[20px] pt-[38px] px-[22px] relative shrink-0 w-full" data-node-id="464:7399" data-name="Hero body">
          <div className="bg-[var(--pri-w,#e8f2ff)] border-4 border-[var(--surf,white)] border-solid content-stretch flex items-center justify-center relative rounded-[28px] shrink-0 size-[88px]" data-node-id="464:7400" data-name="Avatar">
            <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.25] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="I464:7400;360:77">
              HF
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pt-[40px] relative" data-node-id="464:7402" data-name="Text">
            <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="464:7403" data-name="Name">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.25] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="464:7404">
                Hassan Farouk
              </p>
              <Badge className="bg-[var(--warn-w,#fff4d9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Needs reschedule" tone="Warn" />
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7405">
              MRN-010290 · 56 y · Male · Consultation
            </p>
            <div className="content-center flex flex-wrap gap-[18px] items-center relative shrink-0 w-full" data-node-id="464:7406" data-name="Meta">
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:7407" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7408" data-name="Icon/cal">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7411">
                  Tue, Dec 15, 14:30 – 15:00
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:7412" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7413" data-name="Icon/clock">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7416">
                  30 min
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:7417" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7418" data-name="Icon/steth">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSteth} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7422">
                  Dr. Hany Samir
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:7423" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7424" data-name="Icon/building">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBuilding} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7427">
                  Northgate
                </p>
              </div>
              <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:7428" data-name="Meta item">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7429" data-name="Icon/umbrella">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUmbrella} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7432">
                  MetLife
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[8px] items-center pt-[40px] relative shrink-0" data-node-id="464:7433" data-name="Actions">
            <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="464:7124" data-name="Button · Reschedule">
              <div className="relative shrink-0 size-[18px]" data-node-id="I464:7124;359:16" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I464:7124;359:18">
                Reschedule
              </p>
            </div>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="464:7129" data-name="Button · Cancel">
              <div className="relative shrink-0 size-[18px]" data-node-id="I464:7129;359:52" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I464:7129;359:54">
                Cancel
              </p>
            </div>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="464:7134" data-name="Button · Insurance approval">
              <div className="relative shrink-0 size-[18px]" data-node-id="I464:7134;359:52" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I464:7134;359:54">
                Insurance approval
              </p>
            </div>
          </div>
        </div>
        <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex items-center px-[22px] py-[12px] relative shrink-0 w-full" data-node-id="464:7434" data-name="Hero foot">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7396">
            No known allergies
          </p>
        </div>
      </div>
      <Alert className="bg-[var(--warn-w,#fff4d9)] border border-[var(--warn,#8a5a00)] border-solid content-stretch flex gap-[12px] items-start px-[14px] py-[12px] relative rounded-[var(--r-md,10px)] shrink-0 w-full" description="A schedule exception overlaps it. It hasn't been moved. Reschedule or cancel it." title="This appointment needs a new time." />
      <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-node-id="464:7442" data-name="Split">
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px relative" data-node-id="464:7443" data-name="Main">
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:7481" data-name="Card · Appointment details">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7482" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7483" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7484" data-name="Icon/cal">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal1} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7487" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:7488">
                  Appointment details
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7489">
                  What was booked, for whom and how.
                </p>
              </div>
            </div>
            <div className="content-center flex flex-wrap gap-[16px_20px] items-center relative shrink-0 w-full" data-node-id="464:7445" data-name="Key values">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[3px] items-start not-italic relative shrink-0 w-[206px]" data-node-id="464:7446" data-name="Doctor">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7447">
                  Doctor
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7448">
                  Dr. Hany Samir
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[3px] items-start not-italic relative shrink-0 w-[206px]" data-node-id="464:7449" data-name="Branch">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7450">
                  Branch
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7451">
                  Northgate
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[3px] items-start not-italic relative shrink-0 w-[206px]" data-node-id="464:7452" data-name="Scheduled">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7453">
                  Scheduled
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7454">
                  Tue, Dec 15, 14:30 – 15:00
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[3px] items-start not-italic relative shrink-0 w-[206px]" data-node-id="464:7455" data-name="Duration">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7456">
                  Duration
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7457">
                  30 min
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[3px] items-start not-italic relative shrink-0 w-[206px]" data-node-id="464:7458" data-name="Visit type">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7459">
                  Visit type
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7460">
                  Consultation
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[3px] items-start not-italic relative shrink-0 w-[206px]" data-node-id="464:7461" data-name="Linked visit">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7462">
                  Linked visit
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7463">
                  Dec 2, 2026 · Examination
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[3px] items-start not-italic relative shrink-0 w-[206px]" data-node-id="464:7464" data-name="Requested service">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7465">
                  Requested service
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7466">
                  Not provided
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[3px] items-start not-italic relative shrink-0 w-[206px]" data-node-id="464:7467" data-name="Booking source">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7468">
                  Booking source
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7469">
                  Reception
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[3px] items-start not-italic relative shrink-0 w-[206px]" data-node-id="464:7470" data-name="Payer">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7471">
                  Payer
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7472">
                  MetLife
                </p>
              </div>
              <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:7473" data-name="Insurance approval">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7474">
                  Insurance approval
                </p>
                <Badge className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Pending" showDot={false} tone="Info" />
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[3px] items-start not-italic relative shrink-0 w-[206px]" data-node-id="464:7475" data-name="Created">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7476">
                  Created
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7477">
                  Dec 12, 2026, 14:02
                </p>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[3px] items-start not-italic relative shrink-0 w-[660px]" data-node-id="464:7478" data-name="Notes">
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7479">
                  Notes
                </p>
                <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7480">
                  Bring previous lab results.
                </p>
              </div>
            </div>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:7522" data-name="Card · Messages to the patient">
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="464:7523" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7524" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7525" data-name="Icon/mail">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconMail} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7528" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:7529">
                  Messages to the patient
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7530">
                  Confirmations, reminders and changes sent for this appointment.
                </p>
              </div>
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="496:12884" data-name="Button · Send message">
                <div className="relative shrink-0 size-[16px]" data-node-id="I496:12884;359:40" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I496:12884;359:42">
                  Send message
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-full" data-node-id="464:7490" data-name="Messages">
              <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[12px] h-[84px] items-start relative shrink-0 w-full" data-node-id="464:7491" data-name="Message · Booking confirmed">
                <div className="bg-[var(--good-w,#e6f5e9)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" data-node-id="464:7492" data-name="Icon">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:7493" data-name="Icon/check">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="464:7495" data-name="Body">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="464:7496" data-name="Head">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7497">
                      Booking confirmed
                    </p>
                    <Badge className="bg-[var(--neu-w,#eef0f3)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="SMS" showDot={false} />
                    <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Sent" showDot={false} tone="Good" />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:7504">
                    Hi Hassan, your appointment with Dr. Hany Samir is confirmed for Tue, Dec 15 at 14:30.
                  </p>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="464:7505">
                    To +20 122 410 7781 · Sent Dec 3, 10:15
                  </p>
                </div>
              </div>
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7506" data-name="Message · Reminder">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" data-node-id="464:7507" data-name="Icon">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:7508" data-name="Icon/bell">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBell} />
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="464:7511" data-name="Body">
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="464:7512" data-name="Head">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7513">
                      Reminder
                    </p>
                    <Badge className="bg-[var(--neu-w,#eef0f3)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="SMS" showDot={false} />
                    <Badge className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Pending" showDot={false} tone="Info" />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="464:7520">
                    To +20 122 410 7781 · Scheduled for Dec 14, 14:30
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="464:7521">{`The recipient address is a snapshot. Editing the patient later doesn't change it.`}</p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[400px]" data-node-id="464:7444" data-name="Side">
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:7532" data-name="Card · Visit">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7533" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7534" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7535" data-name="Icon/activity">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconActivity} />
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="464:7537" data-name="Title">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="464:7538">
                  Visit
                </p>
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] w-full" data-node-id="464:7531">{`No visit yet. It's created when the patient checks in.`}</p>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:7556" data-name="Card · Status history">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7557" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7558" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7559" data-name="Icon/clock">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock1} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7562" data-name="Title">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:7563">
                  Status history
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7564">
                  2 changes
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="464:7539" data-name="Timeline">
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7540" data-name="Event">
                <div className="h-[16px] relative shrink-0 w-[12px]" data-node-id="464:7542" data-name="Dot wrap">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDotWrap} />
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative" data-node-id="464:7543" data-name="Body">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7544">
                    Confirmed
                  </p>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7545">
                    Dec 3, 10:15 · Rana Adel
                  </p>
                  <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex flex-col items-start px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="464:7546" data-name="Reason">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="464:7547">
                      Booked at reception
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7548" data-name="Event">
                <div className="h-[16px] relative shrink-0 w-[12px]" data-node-id="464:7550" data-name="Dot wrap">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDotWrap1} />
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative" data-node-id="464:7551" data-name="Body">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:7552">
                    Confirmed → Needs reschedule
                  </p>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:7553">
                    Dec 13, 09:12 · System
                  </p>
                  <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex flex-col items-start px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="464:7554" data-name="Reason">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="464:7555">
                      Dr. Hany Samir: annual leave 13:00–16:00 overlaps this appointment.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:7596" data-name="Card · Related">
            <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7597" data-name="Header">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7598" data-name="Icon tile">
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7599" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow} />
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="464:7601" data-name="Title">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="464:7602">
                  Related
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="464:7565" data-name="Links">
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:7566" data-name="Link · Patient profile">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7567" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:7568" data-name="Icon/users">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUsers} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7572" data-name="Text">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:7573">
                    Patient profile
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7574">
                    Contacts, history and documents
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7575" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                </div>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:7577" data-name="Link · Doctor schedule">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7578" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:7579" data-name="Icon/cal">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal1} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7582" data-name="Text">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:7583">
                    Doctor schedule
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7584">
                    Working hours and leave
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7585" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                </div>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:7587" data-name="Link · All appointments">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7588" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:7589" data-name="Icon/list">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconList} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7591" data-name="Text">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:7592">
                    All appointments
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7593">
                    Back to the appointment list
                  </p>
                </div>
                <div className="relative shrink-0 size-[16px]" data-node-id="464:7594" data-name="Icon/arrow">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start left-[32px] overflow-clip pb-[20px] pt-[18px] px-[20px] rounded-[12px] top-[1077px] w-[708px]" data-node-id="464:7616" data-name="Card · Change history">
        <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:7617" data-name="Header">
          <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:7618" data-name="Icon tile">
            <div className="relative shrink-0 size-[16px]" data-node-id="464:7619" data-name="Icon/list">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconList} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7621" data-name="Title">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:7622">
              Change history
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7623">
              Every change to this record, from the audit log.
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="464:7603" data-name="Changes">
          <div className="content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="464:7604" data-name="Change">
            <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="RA" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7607" data-name="Text">
              <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:7608">
                Appointment for Hassan Farouk on Dec 15, 14:30 booked
              </p>
              <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7609">
                Rana Adel · Dec 3, 10:15
              </p>
            </div>
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="464:7610" data-name="Change">
            <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="SY" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:7613" data-name="Text">
              <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:7614">
                Marked Needs reschedule after a schedule exception was added
              </p>
              <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:7615">
                System · Dec 13, 09:12
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
