const assetPathPrefix = "../../../src/assets/appointments";
const imgDot = `${assetPathPrefix}/d894df53aaaf9291.svg`;
const imgLeadingIcon = `${assetPathPrefix}/3689881430c382c6.svg`;
const imgIconChev = `${assetPathPrefix}/c3df725bc9a003ca.svg`;
const imgIconSearch = `${assetPathPrefix}/919cf52fb517e9ce.svg`;
const imgIconPin = `${assetPathPrefix}/81dcc6b75666b1ba.svg`;
const imgIconDown = `${assetPathPrefix}/3c359610ed6c573c.svg`;
const imgIcon = `${assetPathPrefix}/0f1c2f4d29b2c6ab.svg`;
const imgIconBell = `${assetPathPrefix}/6e69252c196c7a79.svg`;
const imgIconPlus = `${assetPathPrefix}/3131e4dbda9253f1.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/a4a13bc94720f954.svg`;
const imgLeadingIcon2 = `${assetPathPrefix}/148e544b2585eecc.svg`;
const imgLeadingIcon3 = `${assetPathPrefix}/cab6af7c09c7d906.svg`;
const imgTrailingIcon = `${assetPathPrefix}/05111629041cc66d.svg`;
const imgEllipse = `${assetPathPrefix}/c335f20009afbb42.svg`;
const imgEllipse1 = `${assetPathPrefix}/6f00a6d3024247c6.svg`;
const imgEllipse2 = `${assetPathPrefix}/b7eaf9427ccb9046.svg`;
const imgEllipse3 = `${assetPathPrefix}/63537ba6795d3347.svg`;
const imgEllipse4 = `${assetPathPrefix}/a9a1f1ec46e990ca.svg`;
const imgIconClock = `${assetPathPrefix}/b7d91d18db0ace4a.svg`;
const imgIcon1 = `${assetPathPrefix}/c32edd94ad664eb6.svg`;
const imgIconInfo = `${assetPathPrefix}/7a41a0234d357737.svg`;

type BadgeProps = {
  className?: string;
  label?: string;
  showDot?: boolean;
  tone?: "Warn";
};

function Badge({ className, label = "Status", showDot = true, tone = "Warn" }: BadgeProps) {
  return (
    <div className={className || "bg-[var(--warn-w,#fff4d9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)]"} data-node-id="360:61">
      {showDot && (
        <div className="relative shrink-0 size-[6px]" data-node-id="360:62" data-name="Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
        </div>
      )}
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--warn,#8a5a00)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:63">
        {label}
      </p>
    </div>
  );
}

type CalendarEventProps = {
  className?: string;
  patient?: string;
  status?: "Pending approval" | "Confirmed";
  time?: string;
  type?: string;
};

function CalendarEvent({ className, patient = "Mona Adel", status = "Pending approval", time = "10:30–10:50", type = "Examination" }: CalendarEventProps) {
  const isConfirmed = status === "Confirmed";
  return (
    <div className={className || `[word-break:break-word] border-l-3 border-solid content-stretch flex flex-col gap-px h-[50px] items-start leading-[1.4] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] relative rounded-[6px] w-[200px] whitespace-nowrap ${isConfirmed ? "bg-[var(--good-w,#e6f5e9)] border-[var(--good,#0b7a26)]" : "bg-[var(--pri-w,#e8f2ff)] border-[var(--pri,#0059c8)]"}`} id={isConfirmed ? "node-460_3696" : "node-460_3692"}>
      <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="460:3693">
        {time}
      </p>
      <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)]" data-node-id="460:3694">
        {patient}
      </p>
      <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="460:3695">
        {type}
      </p>
    </div>
  );
}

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

type ButtonProps = {
  className?: string;
  icon?: React.ReactNode | null;
  label?: string;
  showIcon?: boolean;
  size?: "Small";
  state?: "Default";
  variant?: "Primary";
};

function Button({ className, icon = null, label = "Button", showIcon = true, size = "Small", state = "Default", variant = "Primary" }: ButtonProps) {
  return (
    <div className={className || "bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px]"} data-node-id="359:3">
      {showIcon &&
        (icon || (
          <div className="relative shrink-0 size-[16px]" data-node-id="359:4" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
          </div>
        ))}
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="359:6">
        {label}
      </p>
    </div>
  );
}

type SegmentItemProps = {
  className?: string;
  label?: string;
  selected?: boolean;
};

function SegmentItem({ className, label = "Day", selected = false }: SegmentItemProps) {
  const isSelected = selected;
  return (
    <div className={className || `content-stretch flex h-[32px] items-center px-[12px] relative rounded-[7px] ${isSelected ? "bg-[var(--surf,white)] drop-shadow-[0px_1px_1px_#0f16230f]" : ""}`} id={isSelected ? "node-361_135" : "node-361_133"}>
      {!selected && (
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="361:134">
          {label}
        </p>
      )}
      {isSelected && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="361:136">
          {label}
        </p>
      )}
    </div>
  );
}

type TopBarProps = {
  className?: string;
  branch?: string;
  currentPage?: string;
  showBranch?: boolean;
};

function TopBar({ className, branch = "All branches", currentPage = "Dashboard", showBranch = true }: TopBarProps) {
  return (
    <div className={className || "bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[8px] h-[60px] items-center px-[16px] relative w-[1192px]"} data-node-id="427:3153" data-name="Top Bar">
      <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip relative" data-node-id="427:3154" data-name="Breadcrumbs">
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="427:3155">
          Al Noor Medical Group
        </p>
        <div className="relative shrink-0 size-[14px]" data-node-id="427:3156" data-name="Icon/chev">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChev} />
        </div>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="427:3158">
          {currentPage}
        </p>
      </div>
      <div className="bg-[var(--bg,#f4f5f7)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[8px] h-[38px] items-center overflow-clip pl-[12px] pr-[8px] relative rounded-[8px] shrink-0 w-[355px]" data-node-id="427:3159" data-name="Search">
        <div className="relative shrink-0 size-[16px]" data-node-id="427:3160" data-name="Icon/search">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSearch} />
        </div>
        <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="427:3163">
          Search
        </p>
        <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center min-h-[22px] overflow-clip px-[6px] relative rounded-[6px] shrink-0" data-node-id="427:3164" data-name="Kbd">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="427:3165">
            Ctrl K
          </p>
        </div>
      </div>
      {showBranch && (
        <div className="border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[8px] items-center min-h-[38px] overflow-clip px-[12px] relative rounded-[8px] shrink-0" data-node-id="427:3166" data-name="Branch">
          <div className="relative shrink-0 size-[16px]" data-node-id="427:3167" data-name="Icon/pin">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPin} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="427:3170">
            {branch}
          </p>
          <div className="relative shrink-0 size-[16px]" data-node-id="427:3171" data-name="Icon/down">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconDown} />
          </div>
        </div>
      )}
      <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="427:3173" data-name="Theme">
        <div className="relative shrink-0 size-[18px]" data-node-id="I427:3173;360:39" data-name="Icon">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
        </div>
      </div>
      <div className="content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[40px]" data-node-id="427:3178" data-name="Language">
        <p className="[word-break:break-word] font-['Noto_Sans_Arabic:SemiBold'] font-semibold leading-[1.5] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" dir="auto" data-node-id="427:3179" style={{ fontVariationSettings: '"wdth" 100' }}>
          ع
        </p>
      </div>
      <div className="content-stretch flex items-center overflow-clip relative shrink-0" data-node-id="427:3180" data-name="Notifications">
        <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="427:3181" data-name="Icon Button">
          <div className="relative shrink-0 size-[18px]" data-node-id="I427:3181;360:39" data-name="Icon/bell">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBell} />
          </div>
        </div>
        <div className="absolute bg-[var(--crit,#b42324)] border-2 border-[var(--surf,white)] border-solid content-stretch flex items-center justify-center left-[20px] min-w-[18px] overflow-clip px-[5px] rounded-[9px] size-[18px] top-[2px]" data-node-id="427:3187" data-name="Count">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="427:3188">
            3
          </p>
        </div>
      </div>
      <div className="content-stretch flex items-center overflow-clip p-[3px] relative rounded-[99px] shrink-0" data-node-id="427:3191" data-name="Account menu">
        <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="RA" />
      </div>
    </div>
  );
}

export default function Content() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-node-id="461:5087" data-name="Content">
      <TopBar className="bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[8px] h-[60px] items-center px-[16px] relative shrink-0 w-full" currentPage="Appointments" />
      <div className="content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[28px] px-[32px] relative shrink-0 w-full" data-node-id="461:5123" data-name="Page">
        <div className="content-stretch flex gap-[16px] items-end relative shrink-0 w-full" data-node-id="461:5134" data-name="Page header">
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="461:5135" data-name="Title">
            <p className="font-['Inter:Bold'] font-bold leading-[1.15] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-2xl,28px)] tracking-[-0.28px]" data-node-id="461:5136">
              Appointments
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.45] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="461:5137">
              Planned reservations. The visit itself is a separate record created at check-in.
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="461:5138" data-name="Actions">
            <div className="bg-[#f0f2f5] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[2px] items-center p-[4px] relative rounded-[10px] shrink-0" data-node-id="461:5124" data-name="Segmented">
              <SegmentItem className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[7px] shrink-0" label="List" />
              <SegmentItem className="bg-[var(--surf,white)] content-stretch drop-shadow-[0px_1px_1px_#0f16230f] flex h-[32px] items-center px-[12px] relative rounded-[7px] shrink-0" label="Calendar" selected />
            </div>
            <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="461:5129" data-name="Button · New appointment">
              <div className="relative shrink-0 size-[18px]" data-node-id="I461:5129;359:16" data-name="Icon/plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPlus} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I461:5129;359:18">
                New appointment
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip px-[18px] py-[16px] relative rounded-[12px] shrink-0 w-full" data-node-id="461:5139" data-name="Calendar bar">
          <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="461:5140" data-name="Top">
            <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="461:5141" data-name="Nav">
              <div className="flex items-center justify-center relative shrink-0" data-node-id="461:5142">
                <div className="flex-none rotate-180">
                  <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px]" data-name="Button ·">
                    <div className="relative shrink-0 size-[16px]" data-node-id="I461:5142;359:40" data-name="Leading icon">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                    </div>
                  </div>
                </div>
              </div>
              <Button className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="Today" showIcon={false} />
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="461:5151" data-name="Button ·">
                <div className="relative shrink-0 size-[16px]" data-node-id="I461:5151;359:40" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                </div>
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="461:5156" data-name="Title">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5157">
                Tuesday, 15 December
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5158">
                2026 · Today
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="461:5159" data-name="Right">
              <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[170px]" data-node-id="461:5160" data-name="Input · 12/15/2026">
                <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I461:5160;361:48" data-name="Field">
                  <div className="relative shrink-0 size-[18px]" data-node-id="I461:5160;361:49" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
                  </div>
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I461:5160;361:52">
                    12/15/2026
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[170px]" data-node-id="461:5173" data-name="Input · Downtown">
                <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I461:5173;361:48" data-name="Field">
                  <div className="relative shrink-0 size-[18px]" data-node-id="I461:5173;361:49" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                  </div>
                  <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I461:5173;361:52">
                    Downtown
                  </p>
                  <div className="relative shrink-0 size-[18px]" data-node-id="I461:5173;366:171" data-name="Trailing icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex gap-[6px] items-center not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="461:5187" data-name="Week">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px]" data-node-id="461:5188" data-name="Day Sun">
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5189">
                Sun
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5190">
                13
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5191">
                No appts
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px]" data-node-id="461:5192" data-name="Day Mon">
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5193">
                Mon
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5194">
                14
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5195">
                14 appts
              </p>
            </div>
            <div className="bg-[var(--pri,#0059c8)] content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px] text-[color:var(--pri-ink,white)]" data-node-id="461:5196" data-name="Day Tue">
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[length:var(--fs-sm,13px)]" data-node-id="461:5197">
                Tue
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[length:var(--fs-lg,16px)]" data-node-id="461:5198">
                15
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[length:var(--fs-xs,12px)]" data-node-id="461:5199">
                18 appts
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px]" data-node-id="461:5200" data-name="Day Wed">
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5201">
                Wed
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5202">
                16
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5203">
                16 appts
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px]" data-node-id="461:5204" data-name="Day Thu">
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5205">
                Thu
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5206">
                17
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5207">
                12 appts
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px]" data-node-id="461:5208" data-name="Day Fri">
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5209">
                Fri
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5210">
                18
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5211">
                No appts
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px]" data-node-id="461:5212" data-name="Day Sat">
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5213">
                Sat
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5214">
                19
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5215">
                9 appts
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="461:5216" data-name="Calendar">
          <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[16px] items-center px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="461:5217" data-name="Day summary">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="461:5218">
              18 booked appointments · 3 doctors on duty
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="461:5752" data-name="Spacer" />
            <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="461:5219" data-name="Legend">
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[6px] items-center px-[10px] py-[4px] relative rounded-[99px] shrink-0" data-node-id="461:5220" data-name="Chip · Pending approval">
                <div className="relative shrink-0 size-[8px]" data-node-id="461:5221" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5222">
                  Pending approval
                </p>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5223">
                  3
                </p>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[6px] items-center px-[10px] py-[4px] relative rounded-[99px] shrink-0" data-node-id="461:5224" data-name="Chip · Confirmed">
                <div className="relative shrink-0 size-[8px]" data-node-id="461:5225" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse1} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5226">
                  Confirmed
                </p>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5227">
                  9
                </p>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[6px] items-center px-[10px] py-[4px] relative rounded-[99px] shrink-0" data-node-id="461:5228" data-name="Chip · Needs reschedule">
                <div className="relative shrink-0 size-[8px]" data-node-id="461:5229" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5230">
                  Needs reschedule
                </p>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5231">
                  2
                </p>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[6px] items-center px-[10px] py-[4px] relative rounded-[99px] shrink-0" data-node-id="461:5232" data-name="Chip · Completed">
                <div className="relative shrink-0 size-[8px]" data-node-id="461:5233" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse3} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5234">
                  Completed
                </p>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5235">
                  2
                </p>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[6px] items-center px-[10px] py-[4px] relative rounded-[99px] shrink-0" data-node-id="461:5236" data-name="Chip · No-show">
                <div className="relative shrink-0 size-[8px]" data-node-id="461:5237" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse4} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5238">
                  No-show
                </p>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5239">
                  1
                </p>
              </div>
              <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[6px] items-center px-[10px] py-[4px] relative rounded-[99px] shrink-0" data-node-id="461:5240" data-name="Chip · Leave or unavailable">
                <div className="relative shrink-0 size-[8px]" data-node-id="461:5241" data-name="Ellipse">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgEllipse2} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5242">
                  Leave
                </p>
              </div>
            </div>
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex items-center relative shrink-0 w-full" data-node-id="461:5243" data-name="Doctor headers">
            <div className="content-stretch flex h-[64px] items-center justify-center relative shrink-0 w-[56px]" data-node-id="461:5244" data-name="Time zone">
              <div className="relative shrink-0 size-[16px]" data-node-id="461:5245" data-name="Icon/clock">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock} />
              </div>
            </div>
            <div className="border-[var(--line,#e3e6eb)] border-l border-solid content-stretch flex gap-[10px] h-[64px] items-center p-[12px] relative shrink-0 w-[356px]" data-node-id="461:5248" data-name="Doctor · Dr. Karim Nabil">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="KN" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="461:5251" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="461:5252">
                  Dr. Karim Nabil
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5253">
                  Dermatology · 09:00–15:00
                </p>
              </div>
              <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex items-center px-[8px] py-[2px] relative rounded-[99px] shrink-0" data-node-id="461:5254" data-name="Count">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5255">
                  6
                </p>
              </div>
              <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="461:5256" data-name="Icon button · plus">
                <div className="relative shrink-0 size-[18px]" data-node-id="I461:5256;360:39" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                </div>
              </div>
            </div>
            <div className="border-[var(--line,#e3e6eb)] border-l border-solid content-stretch flex gap-[10px] h-[64px] items-center p-[12px] relative shrink-0 w-[356px]" data-node-id="461:5261" data-name="Doctor · Dr. Sara Fawzy">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="SF" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="461:5264" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="461:5265">
                  Dr. Sara Fawzy
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5266">
                  Cardiology · 09:00–13:00, 14:00–17:00
                </p>
              </div>
              <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex items-center px-[8px] py-[2px] relative rounded-[99px] shrink-0" data-node-id="461:5267" data-name="Count">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5268">
                  5
                </p>
              </div>
              <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="461:5269" data-name="Icon button · plus">
                <div className="relative shrink-0 size-[18px]" data-node-id="I461:5269;360:39" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                </div>
              </div>
            </div>
            <div className="border-[var(--line,#e3e6eb)] border-l border-solid content-stretch flex gap-[10px] h-[64px] items-center p-[12px] relative shrink-0 w-[356px]" data-node-id="461:5274" data-name="Doctor · Dr. Hany Samir">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="HS" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="461:5277" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="461:5278">
                  Dr. Hany Samir
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5279">
                  Pediatrics · 10:00–16:00
                </p>
              </div>
              <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex items-center px-[8px] py-[2px] relative rounded-[99px] shrink-0" data-node-id="461:5280" data-name="Count">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5281">
                  4
                </p>
              </div>
              <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="461:5282" data-name="Icon button · plus">
                <div className="relative shrink-0 size-[18px]" data-node-id="I461:5282;360:39" data-name="Icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-[var(--surf2,#f0f2f5)] h-[1200px] overflow-clip relative shrink-0 w-[1126px]" data-node-id="461:5287" data-name="Day grid">
            <div className="absolute bg-[var(--surf,white)] h-[900px] left-[56px] top-0 w-[356px]" data-node-id="461:5288" data-name="Working hours" />
            <div className="absolute bg-[var(--line,#e3e6eb)] h-[1200px] left-[56px] top-0 w-px" data-node-id="461:5289" data-name="Column rule" />
            <div className="absolute bg-[var(--surf,white)] h-[600px] left-[412px] top-0 w-[356px]" data-node-id="461:5290" data-name="Working hours" />
            <div className="absolute bg-[var(--surf,white)] h-[450px] left-[412px] top-[750px] w-[356px]" data-node-id="461:5291" data-name="Working hours" />
            <div className="absolute bg-[var(--line,#e3e6eb)] h-[1200px] left-[412px] top-0 w-px" data-node-id="461:5292" data-name="Column rule" />
            <div className="absolute bg-[var(--surf,white)] h-[901px] left-[768px] top-[150px] w-[356px]" data-node-id="461:5293" data-name="Working hours" />
            <div className="absolute bg-[var(--line,#e3e6eb)] h-[1200px] left-[768px] top-0 w-px" data-node-id="461:5294" data-name="Column rule" />
            <div className="absolute bg-[var(--warn-w,#fff4d9)] border border-[var(--warn,#8a5a00)] border-dashed content-stretch flex gap-[6px] h-[446px] items-start left-[772px] overflow-clip pl-[10px] pt-[8px] rounded-[6px] top-[602px] w-[350px]" data-node-id="461:5295" data-name="Leave">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[length:var(--fs-sm,13px)] text-[transparent] whitespace-nowrap" data-node-id="461:5299">
                Annual leave · 13:00–16:00
              </p>
            </div>
            <div className="absolute bg-[var(--line,#e3e6eb)] h-px left-[56px] opacity-70 top-0 w-[1070px]" data-node-id="461:5300" data-name="Hour line" />
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[1.4] left-[10px] not-italic text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] top-[4.25px] whitespace-nowrap" data-node-id="461:5301">
              09:00
            </p>
            <div className="absolute bg-[var(--line,#e3e6eb)] h-px left-[56px] opacity-70 top-[150px] w-[1070px]" data-node-id="461:5302" data-name="Hour line" />
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[1.4] left-[10px] not-italic text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] top-[143px] whitespace-nowrap" data-node-id="461:5303">
              10:00
            </p>
            <div className="absolute bg-[var(--line,#e3e6eb)] h-px left-[56px] opacity-70 top-[300px] w-[1070px]" data-node-id="461:5304" data-name="Hour line" />
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[1.4] left-[10px] not-italic text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] top-[293px] whitespace-nowrap" data-node-id="461:5305">
              11:00
            </p>
            <div className="absolute bg-[var(--line,#e3e6eb)] h-px left-[56px] opacity-70 top-[450px] w-[1070px]" data-node-id="461:5306" data-name="Hour line" />
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[1.4] left-[10px] not-italic text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] top-[443px] whitespace-nowrap" data-node-id="461:5307">
              12:00
            </p>
            <div className="absolute bg-[var(--line,#e3e6eb)] h-px left-[56px] opacity-70 top-[600px] w-[1070px]" data-node-id="461:5308" data-name="Hour line" />
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[1.4] left-[10px] not-italic text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] top-[593px] whitespace-nowrap" data-node-id="461:5309">
              13:00
            </p>
            <div className="absolute bg-[var(--line,#e3e6eb)] h-px left-[56px] opacity-70 top-[750px] w-[1070px]" data-node-id="461:5310" data-name="Hour line" />
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[1.4] left-[10px] not-italic text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] top-[743px] whitespace-nowrap" data-node-id="461:5311">
              14:00
            </p>
            <div className="absolute bg-[var(--line,#e3e6eb)] h-px left-[56px] opacity-70 top-[900px] w-[1070px]" data-node-id="461:5312" data-name="Hour line" />
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[1.4] left-[10px] not-italic text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] top-[893px] whitespace-nowrap" data-node-id="461:5313">
              15:00
            </p>
            <div className="absolute bg-[var(--line,#e3e6eb)] h-px left-[56px] opacity-70 top-[1050px] w-[1070px]" data-node-id="461:5314" data-name="Hour line" />
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[1.4] left-[10px] not-italic text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] top-[1043px] whitespace-nowrap" data-node-id="461:5315">
              16:00
            </p>
            <div className="absolute bg-[var(--line,#e3e6eb)] h-px left-[56px] opacity-70 top-[1200px] w-[1070px]" data-node-id="461:5316" data-name="Hour line" />
            <p className="[word-break:break-word] absolute font-['Inter:Regular'] font-normal leading-[1.4] left-[10px] not-italic text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] top-[1193px] whitespace-nowrap" data-node-id="461:5317">
              17:00
            </p>
            <div className="[word-break:break-word] absolute bg-[var(--surf3,#e7eaef)] border-[var(--ink3,#646e7f)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[47px] items-start leading-[1.4] left-[62px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-px w-[344px] whitespace-nowrap" data-node-id="461:5318" data-name="Calendar Event">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="I461:5318;460:3705">
                09:00–09:20
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold opacity-70 relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)]" data-node-id="I461:5318;460:3706">
                Mona Adel
              </p>
            </div>
            <div className="[word-break:break-word] absolute bg-[var(--good-w,#e6f5e9)] border-[var(--good,#0b7a26)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[47px] items-start leading-[1.4] left-[62px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[151px] w-[344px] whitespace-nowrap" data-node-id="461:5322" data-name="Calendar Event">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="I461:5322;460:3697">
                10:00–10:20
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)]" data-node-id="I461:5322;460:3698">
                Laila Mostafa
              </p>
            </div>
            <CalendarEvent className="[word-break:break-word] absolute bg-[var(--good-w,#e6f5e9)] border-[var(--good,#0b7a26)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[72px] items-start leading-[1.4] left-[62px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[251px] w-[344px] whitespace-nowrap" patient="Kareem Said" status="Confirmed" time="10:40–11:10" />
            <div className="[word-break:break-word] absolute bg-[var(--good-w,#e6f5e9)] border-[var(--good,#0b7a26)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[47px] items-start leading-[1.4] left-[62px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[401px] w-[344px] whitespace-nowrap" data-node-id="461:5330" data-name="Calendar Event">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="I461:5330;460:3697">
                11:40–12:00
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)]" data-node-id="I461:5330;460:3698">
                Mai Gamal
              </p>
            </div>
            <CalendarEvent className="[word-break:break-word] absolute bg-[var(--pri-w,#e8f2ff)] border-[var(--pri,#0059c8)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[72px] items-start leading-[1.4] left-[62px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[601px] w-[344px] whitespace-nowrap" patient="Dina Hamed" time="13:00–13:30" type="Consultation" />
            <div className="[word-break:break-word] absolute bg-[var(--good-w,#e6f5e9)] border-[var(--good,#0b7a26)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[47px] items-start leading-[1.4] left-[62px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[751px] w-[344px] whitespace-nowrap" data-node-id="461:5338" data-name="Calendar Event">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="I461:5338;460:3697">
                14:00–14:20
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)]" data-node-id="I461:5338;460:3698">
                Tamer Ali
              </p>
            </div>
            <div className="[word-break:break-word] absolute bg-[var(--surf3,#e7eaef)] border-[var(--ink3,#646e7f)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[47px] items-start leading-[1.4] left-[418px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[76px] w-[344px] whitespace-nowrap" data-node-id="461:5342" data-name="Calendar Event">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="I461:5342;460:3705">
                09:30–09:50
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold opacity-70 relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)]" data-node-id="I461:5342;460:3706">
                Omar Hassan
              </p>
            </div>
            <div className="[word-break:break-word] absolute bg-[var(--good-w,#e6f5e9)] border-[var(--good,#0b7a26)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[47px] items-start leading-[1.4] left-[418px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[301px] w-[344px] whitespace-nowrap" data-node-id="461:5346" data-name="Calendar Event">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="I461:5346;460:3697">
                11:00–11:20
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)]" data-node-id="I461:5346;460:3698">
                Nour Ibrahim
              </p>
            </div>
            <CalendarEvent className="[word-break:break-word] absolute bg-[var(--good-w,#e6f5e9)] border-[var(--good,#0b7a26)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[72px] items-start leading-[1.4] left-[418px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[401px] w-[344px] whitespace-nowrap" patient="Rania Fathy" status="Confirmed" time="11:40–12:10" type="Follow-up" />
            <CalendarEvent className="[word-break:break-word] absolute bg-[var(--pri-w,#e8f2ff)] border-[var(--pri,#0059c8)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[72px] items-start leading-[1.4] left-[418px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[757px] w-[344px] whitespace-nowrap" patient="Mahmoud Adel" time="14:00–14:30" />
            <div className="[word-break:break-word] absolute bg-[var(--good-w,#e6f5e9)] border-[var(--good,#0b7a26)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[47px] items-start leading-[1.4] left-[418px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[951px] w-[344px] whitespace-nowrap" data-node-id="461:5358" data-name="Calendar Event">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="I461:5358;460:3697">
                15:20–15:40
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)]" data-node-id="I461:5358;460:3698">
                Heba Sami
              </p>
            </div>
            <div className="[word-break:break-word] absolute bg-[var(--crit-w,#fde8e8)] border-[var(--crit,#b42324)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[47px] items-start leading-[1.4] left-[774px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[151px] w-[344px] whitespace-nowrap" data-node-id="461:5362" data-name="Calendar Event">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="I461:5362;460:3709">
                10:00–10:20
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold opacity-70 relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)]" data-node-id="I461:5362;460:3710">
                Ahmed Samy
              </p>
            </div>
            <div className="[word-break:break-word] absolute bg-[var(--pri-w,#e8f2ff)] border-[var(--pri,#0059c8)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[47px] items-start leading-[1.4] left-[774px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[226px] w-[344px] whitespace-nowrap" data-node-id="461:5366" data-name="Calendar Event">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="I461:5366;460:3693">
                10:30–10:50
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)]" data-node-id="I461:5366;460:3694">
                Youssef Ali
              </p>
            </div>
            <div className="[word-break:break-word] absolute bg-[var(--good-w,#e6f5e9)] border-[var(--good,#0b7a26)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[47px] items-start leading-[1.4] left-[774px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[351px] w-[344px] whitespace-nowrap" data-node-id="461:5370" data-name="Calendar Event">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="I461:5370;460:3697">
                11:20–11:40
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)]" data-node-id="I461:5370;460:3698">
                Kamal Ezz
              </p>
            </div>
            <div className="absolute bg-[var(--surf,white)] border-[var(--warn,#8a5a00)] border-l-3 border-solid content-stretch flex gap-[8px] h-[47px] items-center left-[774px] overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[651px] w-[344px]" data-node-id="461:5374" data-name="Calendar Event">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="I461:5374;468:12581" data-name="Info">
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I461:5374;468:12618" data-name="Top">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal h-full leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)] w-[69px]">13:20–13:40</p>
                  <Badge className="bg-[var(--warn-w,#fff4d9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Needs reschedule" showDot={false} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic overflow-hidden relative shrink-0 text-[13px] text-[color:var(--ink,#0f1623)] text-ellipsis w-full whitespace-nowrap" data-node-id="I461:5374;460:3702">
                  Mariam Khaled
                </p>
              </div>
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="I461:5374;468:12586" data-name="Button · Reschedule">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I461:5374;468:12586;359:42">
                  Reschedule
                </p>
              </div>
            </div>
            <div className="absolute bg-[var(--surf,white)] border-[var(--warn,#8a5a00)] border-l-3 border-solid content-stretch flex gap-[8px] h-[72px] items-center left-[774px] overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[826px] w-[344px]" data-node-id="461:5378" data-name="Calendar Event">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px overflow-clip relative" data-node-id="I461:5378;468:12581" data-name="Info">
                <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I461:5378;468:12618" data-name="Top">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal h-full leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)] w-[69px]">14:30–15:00</p>
                  <Badge className="bg-[var(--warn-w,#fff4d9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Needs reschedule" showDot={false} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic overflow-hidden relative shrink-0 text-[13px] text-[color:var(--ink,#0f1623)] text-ellipsis w-full whitespace-nowrap" data-node-id="I461:5378;460:3702">
                  Hassan Farouk
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic overflow-hidden relative shrink-0 text-[12px] text-[color:var(--ink2,#566070)] text-ellipsis w-full whitespace-nowrap" data-node-id="I461:5378;460:3703">
                  Consultation
                </p>
              </div>
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="I461:5378;468:12586" data-name="Button · Reschedule">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I461:5378;468:12586;359:42">
                  Reschedule
                </p>
              </div>
            </div>
            <div className="[word-break:break-word] absolute bg-[var(--good-w,#e6f5e9)] border-[var(--good,#0b7a26)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[47px] items-start leading-[1.4] left-[418px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[501px] w-[344px] whitespace-nowrap" data-node-id="461:5382" data-name="Calendar Event">
              <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)]" data-node-id="I461:5382;460:3697">
                12:20–12:40
              </p>
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)]" data-node-id="I461:5382;460:3698">
                Sherif Nabil
              </p>
            </div>
            <CalendarEvent className="[word-break:break-word] absolute bg-[var(--good-w,#e6f5e9)] border-[var(--good,#0b7a26)] border-l-3 border-solid content-stretch flex flex-col gap-px h-[72px] items-start leading-[1.4] left-[62px] not-italic overflow-clip pl-[9px] pr-[8px] py-[6px] rounded-[6px] top-[501px] w-[344px] whitespace-nowrap" patient="Aya Mounir" status="Confirmed" time="12:20–12:50" />
            <div className="absolute bg-[var(--crit,#b42324)] h-[2px] left-[56px] top-[312.5px] w-[1070px]" data-node-id="461:5390" data-name="Now line" />
            <div className="absolute bg-[var(--crit,#b42324)] content-stretch flex items-center left-[4px] px-[6px] py-px rounded-[99px] top-[303.5px]" data-node-id="461:5391" data-name="Now">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="461:5392">
                11:05
              </p>
            </div>
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[8px] items-center px-[18px] py-[12px] relative shrink-0 w-full" data-node-id="461:5393" data-name="Footnote">
            <div className="relative shrink-0 size-[14px]" data-node-id="461:5394" data-name="Icon/info">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconInfo} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="461:5397">{`Lighter areas are each doctor's working hours at this branch. Cancelled appointments are left out; find them in the list.`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
