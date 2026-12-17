const assetPathPrefix = "../../../src/assets/appointments";
const imgLeadingIcon = `${assetPathPrefix}/3689881430c382c6.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/cdd4ba850c9694bf.svg`;
const imgLeadingIcon2 = `${assetPathPrefix}/4587129f0aa8acee.svg`;
const imgDot = `${assetPathPrefix}/39fd61589d590f79.svg`;
const imgDot1 = `${assetPathPrefix}/c9ca50dfbd23dfb3.svg`;
const imgDot2 = `${assetPathPrefix}/96232c348fbbcb6a.svg`;
const imgDot3 = `${assetPathPrefix}/d894df53aaaf9291.svg`;
const imgDot4 = `${assetPathPrefix}/409ff3303fd0321c.svg`;
const imgSortIcon = `${assetPathPrefix}/b3c17bc1cb734dff.svg`;
const imgSortIcon1 = `${assetPathPrefix}/124d525977c13555.svg`;
const imgIcon = `${assetPathPrefix}/e237b08cb1e5b082.svg`;
const imgIcon1 = `${assetPathPrefix}/0b9ffbc514f7df07.svg`;
const imgIconPlus = `${assetPathPrefix}/3131e4dbda9253f1.svg`;
const imgIconCal = `${assetPathPrefix}/ef2b309bae7b095e.svg`;
const imgIcon2 = `${assetPathPrefix}/ddfaff49279d0bfe.svg`;
const imgIcon3 = `${assetPathPrefix}/3435cabce7e35126.svg`;
const imgIcon4 = `${assetPathPrefix}/9cb9548b5a2088ad.svg`;
const imgIconSearch = `${assetPathPrefix}/f6b92c026b6c1e83.svg`;
const imgIcon5 = `${assetPathPrefix}/664d43148962cda5.svg`;
const imgIconCal1 = `${assetPathPrefix}/2dfcb9d0de69b04f.svg`;
const imgTrailingIcon = `${assetPathPrefix}/05111629041cc66d.svg`;

type ButtonProps = {
  className?: string;
  icon?: React.ReactNode | null;
  label?: string;
  showIcon?: boolean;
  size?: "Small";
  state?: "Default";
  variant?: "Primary" | "Secondary" | "Ghost";
};

function Button({ className, icon = null, label = "Button", showIcon = true, size = "Small", state = "Default", variant = "Primary" }: ButtonProps) {
  const isGhostAndSmallAndDefault = variant === "Ghost" && size === "Small" && state === "Default";
  const isPrimaryAndSmallAndDefault = variant === "Primary" && size === "Small" && state === "Default";
  const isSecondaryAndSmallAndDefault = variant === "Secondary" && size === "Small" && state === "Default";
  return (
    <div className={className || `content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] ${isGhostAndSmallAndDefault ? "" : isSecondaryAndSmallAndDefault ? "bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid" : "bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid"}`} id={isGhostAndSmallAndDefault ? "node-359_75" : isSecondaryAndSmallAndDefault ? "node-359_39" : "node-359_3"}>
      {isPrimaryAndSmallAndDefault &&
        showIcon &&
        (icon || (
          <div className="relative shrink-0 size-[16px]" data-node-id="359:4" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
          </div>
        ))}
      {isPrimaryAndSmallAndDefault && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="359:6">
          {label}
        </p>
      )}
      {isSecondaryAndSmallAndDefault &&
        showIcon &&
        (icon || (
          <div className="relative shrink-0 size-[16px]" data-node-id="359:40" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
          </div>
        ))}
      {isSecondaryAndSmallAndDefault && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="359:42">
          {label}
        </p>
      )}
      {isGhostAndSmallAndDefault &&
        showIcon &&
        (icon || (
          <div className="relative shrink-0 size-[16px]" data-node-id="359:76" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
          </div>
        ))}
      {isGhostAndSmallAndDefault && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="359:78">
          {label}
        </p>
      )}
    </div>
  );
}

type BadgeProps = {
  className?: string;
  label?: string;
  showDot?: boolean;
  tone?: "Neutral" | "Info" | "Good" | "Warn" | "Critical";
};

function Badge({ className, label = "Status", showDot = true, tone = "Neutral" }: BadgeProps) {
  const isCritical = tone === "Critical";
  const isGood = tone === "Good";
  const isInfo = tone === "Info";
  const isNeutral = tone === "Neutral";
  const isWarn = tone === "Warn";
  return (
    <div className={className || `content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] ${isCritical ? "bg-[var(--crit-w,#fde8e8)]" : isWarn ? "bg-[var(--warn-w,#fff4d9)]" : isGood ? "bg-[var(--good-w,#e6f5e9)]" : isInfo ? "bg-[var(--pri-w,#e8f2ff)]" : "bg-[var(--neu-w,#eef0f3)]"}`} id={isCritical ? "node-360_67" : isWarn ? "node-360_61" : isGood ? "node-360_58" : isInfo ? "node-360_55" : "node-360_52"}>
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
      {isCritical && showDot && (
        <div className="relative shrink-0 size-[6px]" data-node-id="360:68" data-name="Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot4} />
        </div>
      )}
      {isCritical && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--crit,#b42324)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:69">
          {label}
        </p>
      )}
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

type TableHeaderCellProps = {
  className?: string;
  direction?: "LTR";
  label?: string;
  sort?: "None" | "Ascending";
  sortable?: boolean;
};

function TableHeaderCell({ className, direction = "LTR", label = "Column", sort = "None", sortable = true }: TableHeaderCellProps) {
  const isAscendingAndLtr = sort === "Ascending" && direction === "LTR";
  const isNoneAndLtr = sort === "None" && direction === "LTR";
  return (
    <div className={className || "content-stretch flex gap-[4px] items-center p-[10px] relative w-[160px]"} id={isAscendingAndLtr ? "node-411_995" : "node-411_991"}>
      {isNoneAndLtr && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="411:992">
          {label}
        </p>
      )}
      {isNoneAndLtr && sortable && (
        <div className="relative shrink-0 size-[14px]" data-node-id="411:993" data-name="Sort icon">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSortIcon} />
        </div>
      )}
      {isAscendingAndLtr && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="411:996">
          {label}
        </p>
      )}
      {isAscendingAndLtr && sortable && (
        <div className="flex items-center justify-center relative shrink-0" data-node-id="411:997">
          <div className="flex-none rotate-180">
            <div className="relative size-[14px]" data-name="Sort icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSortIcon1} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

type FilterTabProps = {
  className?: string;
  count?: string;
  label?: string;
  selected?: boolean;
  tone?: "Neutral" | "Warn" | "Critical";
};

function FilterTab({ className, count = "12", label = "Confirmed", selected = false, tone = "Neutral" }: FilterTabProps) {
  const isNotSelected = !selected;
  const isNotSelectedAndCritical = !selected && tone === "Critical";
  const isNotSelectedAndWarn = !selected && tone === "Warn";
  const isSelectedAndNeutral = selected && tone === "Neutral";
  return (
    <div className={className || `content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative ${isSelectedAndNeutral ? "border-[var(--pri,#0059c8)] border-b-2 border-solid" : ""}`} id={isSelectedAndNeutral ? "node-460_3679" : isNotSelectedAndCritical ? "node-460_3675" : isNotSelectedAndWarn ? "node-460_3671" : "node-460_3667"}>
      {isNotSelected && (
        <>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="460:3668">
            {label}
          </p>
          <div className={`content-stretch flex h-[20px] items-center justify-center min-w-[22px] px-[6px] relative rounded-[10px] shrink-0 ${isNotSelectedAndCritical ? "bg-[var(--crit-w,#fde8e8)]" : isNotSelectedAndWarn ? "bg-[var(--warn-w,#fff4d9)]" : "bg-[var(--surf2,#f0f2f5)]"}`} id={isNotSelectedAndCritical ? "node-460_3677" : isNotSelectedAndWarn ? "node-460_3673" : "node-460_3669"} data-name="Count">
            {!selected && tone === "Neutral" && (
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="460:3670">
                {count}
              </p>
            )}
            {isNotSelectedAndWarn && (
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--warn,#8a5a00)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="460:3674">
                {count}
              </p>
            )}
            {isNotSelectedAndCritical && (
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--crit,#b42324)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="460:3678">
                {count}
              </p>
            )}
          </div>
        </>
      )}
      {isSelectedAndNeutral && (
        <>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="460:3680">
            {label}
          </p>
          <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex h-[20px] items-center justify-center min-w-[22px] px-[6px] relative rounded-[10px] shrink-0" data-node-id="460:3681" data-name="Count">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="460:3682">
              {count}
            </p>
          </div>
        </>
      )}
    </div>
  );
}

type AlertProps = {
  className?: string;
  description?: string;
  showTitle?: boolean;
  title?: string;
  tone?: "Info" | "Warn";
};

function Alert({ className, description = "Short explanation of what happened and what to do next.", showTitle = true, title = "Alert title", tone = "Info" }: AlertProps) {
  const isWarn = tone === "Warn";
  return (
    <div className={className || `border border-solid content-stretch flex gap-[12px] items-start px-[14px] py-[12px] relative rounded-[var(--r-md,10px)] w-[480px] ${isWarn ? "bg-[var(--warn-w,#fff4d9)] border-[var(--warn,#8a5a0059)]" : "bg-[var(--pri-w,#e8f2ff)] border-[var(--pri-l,#bcdcff)]"}`} id={isWarn ? "node-361_93" : "node-361_80"}>
      <div className="relative shrink-0 size-[18px]" id={isWarn ? "node-361_94" : "node-361_81"} data-name="Icon">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={isWarn ? imgIcon1 : imgIcon} />
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" id={isWarn ? "node-361_97" : "node-361_84"} data-name="Body">
        {showTitle && (
          <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 w-full" data-node-id="361:85">
            {title}
          </p>
        )}
        <p className="font-['Inter:Regular'] font-normal relative shrink-0 w-full" data-node-id="361:86">
          {description}
        </p>
      </div>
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

export default function Page() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[28px] px-[32px] relative size-full" data-node-id="460:3961" data-name="Page">
      <div className="content-stretch flex gap-[16px] items-end relative shrink-0 w-full" data-node-id="460:3972" data-name="Page header">
        <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="460:3973" data-name="Title">
          <p className="font-['Inter:Bold'] font-bold leading-[1.15] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-2xl,28px)] tracking-[-0.28px]" data-node-id="460:3974">
            Appointments
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[1.45] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="460:3975">
            Planned reservations. The visit itself is a separate record created at check-in.
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="460:3976" data-name="Actions">
          <div className="bg-[var(--surf2,#f0f2f5)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[2px] items-center p-[4px] relative rounded-[10px] shrink-0" data-node-id="460:3962" data-name="Segmented">
            <SegmentItem className="bg-[var(--surf,white)] content-stretch drop-shadow-[0px_1px_1px_#0f16230f] flex h-[32px] items-center px-[12px] relative rounded-[7px] shrink-0" label="List" selected />
            <SegmentItem className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[7px] shrink-0" label="Calendar" />
          </div>
          <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="460:3967" data-name="Button · New appointment">
            <div className="relative shrink-0 size-[18px]" data-node-id="I460:3967;359:16" data-name="Icon/plus">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPlus} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I460:3967;359:18">
              New appointment
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex gap-[14px] items-start relative shrink-0 w-full" data-node-id="460:4019" data-name="KPIs">
        <div className="bg-[var(--surf,white)] border border-[var(--pri-l,#bcdcff)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px px-[16px] py-[14px] relative rounded-[var(--r-lg,14px)] self-stretch" data-node-id="460:3977" data-name="KPI · Booked today">
          <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="I460:3977;362:106" data-name="Top">
            <div className="bg-[var(--pri,#0059c8)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[28px]" data-node-id="I460:3977;362:107" data-name="Icon chip">
              <div className="relative shrink-0 size-[16px]" data-node-id="I460:3977;362:108" data-name="Icon/cal">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I460:3977;362:111">
              Booked today
            </p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.15] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-2xl,28px)] tracking-[-0.28px] whitespace-nowrap" data-node-id="I460:3977;362:112">
            24
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I460:3977;362:113">
            4 completed · 12 upcoming
          </p>
        </div>
        <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px px-[16px] py-[14px] relative rounded-[var(--r-lg,14px)] self-stretch" data-node-id="460:3988" data-name="KPI · Pending approval">
          <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="I460:3988;362:106" data-name="Top">
            <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[28px]" data-node-id="I460:3988;362:107" data-name="Icon chip">
              <div className="relative shrink-0 size-[16px]" data-node-id="I460:3988;362:108" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I460:3988;362:111">
              Pending approval
            </p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.15] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-2xl,28px)] tracking-[-0.28px] whitespace-nowrap" data-node-id="I460:3988;362:112">
            3
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I460:3988;362:113">
            Online requests to review
          </p>
        </div>
        <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px px-[16px] py-[14px] relative rounded-[var(--r-lg,14px)] self-stretch" data-node-id="460:3999" data-name="KPI · Needs reschedule">
          <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="I460:3999;362:106" data-name="Top">
            <div className="bg-[var(--warn-w,#fff4d9)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[28px]" data-node-id="I460:3999;362:107" data-name="Icon chip">
              <div className="relative shrink-0 size-[16px]" data-node-id="I460:3999;362:108" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I460:3999;362:111">
              Needs reschedule
            </p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.15] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-2xl,28px)] tracking-[-0.28px] whitespace-nowrap" data-node-id="I460:3999;362:112">
            2
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I460:3999;362:113">
            A schedule exception overlaps them
          </p>
        </div>
        <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px px-[16px] py-[14px] relative rounded-[var(--r-lg,14px)] self-stretch" data-node-id="460:4009" data-name="KPI · No-show rate">
          <div className="content-stretch flex gap-[8px] items-center overflow-clip relative shrink-0" data-node-id="I460:4009;362:106" data-name="Top">
            <div className="bg-[var(--crit-w,#fde8e8)] content-stretch flex items-center justify-center overflow-clip relative rounded-[8px] shrink-0 size-[28px]" data-node-id="I460:4009;362:107" data-name="Icon chip">
              <div className="relative shrink-0 size-[16px]" data-node-id="I460:4009;362:108" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I460:4009;362:111">
              No-show rate
            </p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.15] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-2xl,28px)] tracking-[-0.28px] whitespace-nowrap" data-node-id="I460:4009;362:112">
            4%
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I460:4009;362:113">
            1 of 25 resolved
          </p>
        </div>
      </div>
      <Alert className="bg-[var(--pri-w,#e8f2ff)] border border-[var(--pri-l,#bcdcff)] border-solid content-stretch flex gap-[12px] items-start px-[14px] py-[12px] relative rounded-[var(--r-md,10px)] shrink-0 w-full" description="Review online bookings to approve or reject them." title="3 online requests waiting for approval." />
      <Alert className="bg-[var(--warn-w,#fff4d9)] border border-[var(--warn,#8a5a00)] border-solid content-stretch flex gap-[12px] items-start px-[14px] py-[12px] relative rounded-[var(--r-md,10px)] shrink-0 w-full" description="A schedule exception now overlaps them. Pick a new time or cancel." title="2 appointments need rescheduling." tone="Warn" />
      <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="460:4080" data-name="Search and filters">
        <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[2px] items-center px-[18px] relative shrink-0 w-full" data-node-id="460:4081" data-name="Status tabs">
          <FilterTab className="border-[var(--pri,#0059c8)] border-b-2 border-solid content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="24" label="All" selected />
          <FilterTab className="content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="3" label="Pending approval" />
          <FilterTab className="content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" />
          <FilterTab className="content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="2" label="Needs reschedule" tone="Warn" />
          <FilterTab className="content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="2" label="Cancelled" />
          <FilterTab className="content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="1" label="No-show" tone="Critical" />
          <FilterTab className="content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="4" label="Completed" />
        </div>
        <div className="content-stretch flex gap-[8px] items-center px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="460:4110" data-name="Filters">
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[335px]" data-node-id="460:4034" data-name="Input · Search patient or MRN">
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I460:4034;361:48" data-name="Field">
              <div className="relative shrink-0 size-[18px]" data-node-id="I460:4034;361:49" data-name="Icon/search">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSearch} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I460:4034;361:52">
                Search patient or MRN
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-[250px]" data-node-id="460:4047" data-name="Day navigator">
            <div className="flex items-center justify-center relative shrink-0" data-node-id="460:4048">
              <div className="flex-none rotate-180">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] size-[40px]" data-name="Icon button · chev">
                  <div className="relative shrink-0 size-[18px]" data-node-id="I460:4048;360:39" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
                  </div>
                </div>
              </div>
            </div>
            <div className="border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[8px] h-[40px] items-center px-[12px] relative rounded-[8px] shrink-0 w-[178px]" data-node-id="460:4053" data-name="Date">
              <div className="relative shrink-0 size-[16px]" data-node-id="460:4054" data-name="Icon/cal">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal1} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="460:4057">
                Today · Tue, Dec 15
              </p>
            </div>
            <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="460:4058" data-name="Icon button · chev">
              <div className="relative shrink-0 size-[18px]" data-node-id="I460:4058;360:39" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[158px]" data-node-id="460:4063" data-name="Input · Today">
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I460:4063;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I460:4063;361:52">
                Today
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I460:4063;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[158px]" data-node-id="462:13825" data-name="Input · Today">
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I462:13825;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I462:13825;361:52">
                All doctors
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I462:13825;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[158px]" data-node-id="462:13833" data-name="Input · Today">
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I462:13833;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I462:13833;361:52">
                All sources
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I462:13833;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="460:4111" data-name="Appointments table">
        <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="460:4291" data-name="Table">
          <div className="bg-[#f0f2f5] border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex items-center relative shrink-0 w-full" data-node-id="460:4292" data-name="thead">
            <TableHeaderCell className="content-stretch flex gap-[4px] items-center p-[10px] relative shrink-0 w-[190px]" label="When" sort="Ascending" />
            <TableHeaderCell className="content-stretch flex gap-[4px] items-center p-[10px] relative shrink-0 w-[250px]" label="Patient" sortable={false} />
            <TableHeaderCell className="content-stretch flex gap-[4px] items-center p-[10px] relative shrink-0 w-[220px]" label="Doctor" sortable={false} />
            <TableHeaderCell className="content-stretch flex gap-[4px] items-center p-[10px] relative shrink-0 w-[226px]" label="Visit type" sortable={false} />
            <TableHeaderCell className="content-stretch flex gap-[4px] items-center p-[10px] relative shrink-0 w-[160px]" label="Status" sortable={false} />
            <TableHeaderCell className="content-stretch flex gap-[4px] items-center p-[10px] relative shrink-0 w-[82px]" label="Actions" sortable={false} />
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex h-[67px] items-center min-h-[60px] relative shrink-0 w-full" data-node-id="460:4317" data-name="Row 1">
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[190px]" data-node-id="460:4318" data-name="td · When">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4116" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4117">
                  Tue, Dec 15
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4118">
                  08:30–08:50
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-center p-[10px] relative shrink-0 w-[250px]" data-node-id="460:4319" data-name="td · Patient">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="AS" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4121" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="460:4122">
                  Ahmed Samy
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4123">
                  MRN-010198
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[220px]" data-node-id="460:4320" data-name="td · Doctor">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4124" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4125">
                  Dr. Hany Samir
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4126">
                  Northgate
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[226px]" data-node-id="460:4321" data-name="td · Visit type">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4127" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4128">
                  Examination
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4129">
                  Reception · Self-pay
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[160px]" data-node-id="460:4322" data-name="td · Status">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="460:4112" data-name="Status">
                <Badge className="bg-[var(--crit-w,#fde8e8)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="No-show" tone="Critical" />
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[82px]" data-node-id="460:4323" data-name="td · Actions">
              <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="Open" showIcon={false} variant="Secondary" />
            </div>
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex h-[67px] items-center min-h-[60px] relative shrink-0 w-full" data-node-id="460:4324" data-name="Row 2">
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[190px]" data-node-id="460:4325" data-name="td · When">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4139" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4140">
                  Tue, Dec 15
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4141">
                  09:00–09:20
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-center p-[10px] relative shrink-0 w-[250px]" data-node-id="460:4326" data-name="td · Patient">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="MA" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4144" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="460:4145">
                  Mona Adel
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4146">
                  MRN-010231
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[220px]" data-node-id="460:4327" data-name="td · Doctor">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4147" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4148">
                  Dr. Karim Nabil
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4149">
                  Downtown
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[226px]" data-node-id="460:4328" data-name="td · Visit type">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4150" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4151">
                  Examination
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4152">
                  Reception · Self-pay
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[160px]" data-node-id="460:4329" data-name="td · Status">
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="460:4134" data-name="Status">
                <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Completed" tone="Good" />
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="460:4138">
                  Visit: Completed
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[82px]" data-node-id="460:4330" data-name="td · Actions">
              <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="Open" showIcon={false} variant="Secondary" />
            </div>
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex h-[67px] items-center min-h-[60px] relative shrink-0 w-full" data-node-id="460:4331" data-name="Row 3">
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[190px]" data-node-id="460:4332" data-name="td · When">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4162" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4163">
                  Tue, Dec 15
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4164">
                  09:30–09:50
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-center p-[10px] relative shrink-0 w-[250px]" data-node-id="460:4333" data-name="td · Patient">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="OH" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4167" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="460:4168">
                  Omar Hassan
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4169">
                  MRN-010245
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[220px]" data-node-id="460:4334" data-name="td · Doctor">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4170" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4171">
                  Dr. Sara Fawzy
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4172">
                  Downtown
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[226px]" data-node-id="460:4335" data-name="td · Visit type">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4173" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4174">
                  Consultation
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4175">
                  Reception · AXA Egypt (Approved)
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[160px]" data-node-id="460:4336" data-name="td · Status">
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="460:4157" data-name="Status">
                <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Completed" tone="Good" />
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="460:4161">
                  Visit: Completed
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[82px]" data-node-id="460:4337" data-name="td · Actions">
              <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="Open" showIcon={false} variant="Secondary" />
            </div>
          </div>
          <div className="bg-[var(--surf2,#f0f2f5)] border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex h-[67px] items-center min-h-[60px] relative shrink-0 w-full" data-node-id="460:4338" data-name="Row 4">
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[190px]" data-node-id="460:4339" data-name="td · When">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4185" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4186">
                  Tue, Dec 15
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4187">
                  10:00–10:20
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-center p-[10px] relative shrink-0 w-[250px]" data-node-id="460:4340" data-name="td · Patient">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="LM" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4190" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="460:4191">
                  Laila Mostafa
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4192">
                  MRN-010260
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[220px]" data-node-id="460:4341" data-name="td · Doctor">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4193" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4194">
                  Dr. Karim Nabil
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4195">
                  Downtown
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[226px]" data-node-id="460:4342" data-name="td · Visit type">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4196" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4197">
                  Follow-up
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4198">
                  Online · Self-pay
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[160px]" data-node-id="460:4343" data-name="td · Status">
              <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0" data-node-id="460:4180" data-name="Status">
                <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Confirmed" tone="Good" />
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="460:4184">
                  Visit: In progress
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[82px]" data-node-id="460:4344" data-name="td · Actions">
              <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="Open" showIcon={false} variant="Secondary" />
            </div>
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex h-[67px] items-center min-h-[60px] relative shrink-0 w-full" data-node-id="460:4345" data-name="Row 5">
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[190px]" data-node-id="460:4346" data-name="td · When">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4207" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4208">
                  Tue, Dec 15
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4209">
                  10:30–10:50
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-center p-[10px] relative shrink-0 w-[250px]" data-node-id="460:4347" data-name="td · Patient">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="YA" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4212" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="460:4213">
                  Youssef Ali
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4214">
                  MRN-010274
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[220px]" data-node-id="460:4348" data-name="td · Doctor">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4215" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4216">
                  Dr. Hany Samir
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4217">
                  Northgate
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[226px]" data-node-id="460:4349" data-name="td · Visit type">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4218" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4219">
                  Examination
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4220">
                  Online · Self-pay
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[160px]" data-node-id="460:4350" data-name="td · Status">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="460:4203" data-name="Status">
                <Badge className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Pending approval" tone="Info" />
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[82px]" data-node-id="460:4351" data-name="td · Actions">
              <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="Open" showIcon={false} variant="Secondary" />
            </div>
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex h-[67px] items-center min-h-[60px] relative shrink-0 w-full" data-node-id="460:4352" data-name="Row 6">
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[190px]" data-node-id="460:4353" data-name="td · When">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4229" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4230">
                  Tue, Dec 15
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4231">
                  11:00–11:20
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-center p-[10px] relative shrink-0 w-[250px]" data-node-id="460:4354" data-name="td · Patient">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="NI" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4234" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="460:4235">
                  Nour Ibrahim
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4236">
                  MRN-010281
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[220px]" data-node-id="460:4355" data-name="td · Doctor">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4237" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4238">
                  Dr. Sara Fawzy
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4239">
                  Downtown
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[226px]" data-node-id="460:4356" data-name="td · Visit type">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4240" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4241">
                  Examination
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4242">
                  Reception · Self-pay
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[160px]" data-node-id="460:4357" data-name="td · Status">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="460:4225" data-name="Status">
                <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Confirmed" tone="Good" />
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[82px]" data-node-id="460:4358" data-name="td · Actions">
              <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="Open" showIcon={false} variant="Secondary" />
            </div>
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex h-[67px] items-center min-h-[60px] relative shrink-0 w-full" data-node-id="460:4359" data-name="Row 7">
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[190px]" data-node-id="460:4360" data-name="td · When">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4251" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4252">
                  Tue, Dec 15
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4253">
                  11:20–11:40
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-center p-[10px] relative shrink-0 w-[250px]" data-node-id="460:4361" data-name="td · Patient">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="HF" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4256" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="460:4257">
                  Hassan Farouk
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4258">
                  MRN-010290
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[220px]" data-node-id="460:4362" data-name="td · Doctor">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4259" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4260">
                  Dr. Hany Samir
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4261">
                  Northgate
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[226px]" data-node-id="460:4363" data-name="td · Visit type">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4262" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4263">
                  Consultation
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4264">
                  Reception · MetLife (Pending)
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[160px]" data-node-id="460:4364" data-name="td · Status">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="460:4247" data-name="Status">
                <Badge className="bg-[var(--warn-w,#fff4d9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Needs reschedule" tone="Warn" />
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[82px]" data-node-id="460:4365" data-name="td · Actions">
              <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="Open" showIcon={false} variant="Secondary" />
            </div>
          </div>
          <div className="border-0 border-[var(--line,#e3e6eb)] border-solid content-stretch flex h-[67px] items-center min-h-[60px] relative shrink-0 w-full" data-node-id="460:4366" data-name="Row 8">
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[190px]" data-node-id="460:4367" data-name="td · When">
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4273" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4274">
                  Tue, Dec 15
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4275">
                  12:00–12:20
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-center p-[10px] relative shrink-0 w-[250px]" data-node-id="460:4368" data-name="td · Patient">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="ST" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4278" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="460:4279">
                  Salma Tarek
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4280">
                  MRN-010302
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[220px]" data-node-id="460:4369" data-name="td · Doctor">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4281" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4282">
                  Dr. Karim Nabil
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4283">
                  Downtown
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[226px]" data-node-id="460:4370" data-name="td · Visit type">
              <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="460:4284" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="460:4285">
                  Follow-up
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="460:4286">
                  Reception · Self-pay
                </p>
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[160px]" data-node-id="460:4371" data-name="td · Status">
              <div className="content-stretch flex flex-col items-start relative shrink-0" data-node-id="460:4269" data-name="Status">
                <Badge className="bg-[var(--neu-w,#eef0f3)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Cancelled" />
              </div>
            </div>
            <div className="content-stretch flex items-center p-[10px] relative shrink-0 w-[82px]" data-node-id="460:4372" data-name="td · Actions">
              <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="Open" showIcon={false} variant="Secondary" />
            </div>
          </div>
        </div>
        <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[10px] items-center px-[16px] py-[12px] relative shrink-0 w-full" data-node-id="460:4373" data-name="Table Pagination">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I460:4373;412:1288">
            Showing 1–8 of 24
          </p>
          <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="I460:4373;412:1289" data-name="Spacer" />
          <div className="content-stretch flex gap-[4px] items-center overflow-clip relative shrink-0" data-node-id="I460:4373;412:1290" data-name="Pages">
            <div className="flex items-center justify-center relative shrink-0" data-node-id="I460:4373;412:1291">
              <div className="flex-none rotate-180">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] size-[40px]" data-name="Previous">
                  <div className="relative shrink-0 size-[18px]" data-node-id="I460:4373;412:1291;360:39" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
                  </div>
                </div>
              </div>
            </div>
            <Button className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="1" showIcon={false} />
            <Button className="content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="2" showIcon={false} variant="Ghost" />
            <Button className="content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="3" showIcon={false} variant="Ghost" />
            <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="I460:4373;412:1296" data-name="Next">
              <div className="relative shrink-0 size-[18px]" data-node-id="I460:4373;412:1296;360:39" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
