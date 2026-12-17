const assetPathPrefix = "../../../src/assets/appointments";
const imgLeadingIcon = `${assetPathPrefix}/1d49f1169285e40a.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/cdd4ba850c9694bf.svg`;
const imgIconPlus = `${assetPathPrefix}/216e0de8dee08593.svg`;
const imgLeadingIcon2 = `${assetPathPrefix}/a4a13bc94720f954.svg`;
const imgLeadingIcon3 = `${assetPathPrefix}/148e544b2585eecc.svg`;
const imgLeadingIcon4 = `${assetPathPrefix}/cab6af7c09c7d906.svg`;
const imgTrailingIcon = `${assetPathPrefix}/05111629041cc66d.svg`;
const imgIcon = `${assetPathPrefix}/81d083276adc081b.svg`;

type ButtonProps = {
  className?: string;
  icon?: React.ReactNode | null;
  label?: string;
  showIcon?: boolean;
  size?: "Small" | "Medium";
  state?: "Default";
  variant?: "Primary" | "Secondary";
};

function Button({ className, icon = null, label = "Button", showIcon = true, size = "Medium", state = "Default", variant = "Primary" }: ButtonProps) {
  const isPrimaryAndMediumAndDefault = variant === "Primary" && size === "Medium" && state === "Default";
  const isSecondaryAndSmallAndDefault = variant === "Secondary" && size === "Small" && state === "Default";
  return (
    <div className={className || `border border-solid content-stretch flex gap-[var(--sp2,8px)] items-center justify-center relative ${isSecondaryAndSmallAndDefault ? "bg-[var(--surf,white)] border-[var(--line2,#d2d7de)] h-[32px] px-[var(--sp3,12px)] rounded-[8px]" : "bg-[var(--pri,#0059c8)] border-[var(--pri,#0059c8)] h-[40px] px-[var(--sp4,16px)] rounded-[var(--r-md,10px)]"}`} id={isSecondaryAndSmallAndDefault ? "node-359_39" : "node-359_15"}>
      {isPrimaryAndMediumAndDefault &&
        showIcon &&
        (icon || (
          <div className="relative shrink-0 size-[18px]" data-node-id="359:16" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
          </div>
        ))}
      {isPrimaryAndMediumAndDefault && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="359:18">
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
    <div className="content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[28px] px-[32px] relative size-full" data-node-id="461:5644" data-name="Page">
      <div className="content-stretch flex gap-[16px] items-end relative shrink-0 w-full" data-node-id="461:5655" data-name="Page header">
        <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="461:5656" data-name="Title">
          <p className="font-['Inter:Bold'] font-bold leading-[1.15] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-2xl,28px)] tracking-[-0.28px]" data-node-id="461:5657">
            Appointments
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[1.45] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="461:5658">
            Planned reservations. The visit itself is a separate record created at check-in.
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="461:5659" data-name="Actions">
          <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex gap-[2px] items-center p-[4px] relative rounded-[10px] shrink-0" data-node-id="461:5645" data-name="Segmented">
            <SegmentItem className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[7px] shrink-0" label="List" />
            <SegmentItem className="bg-[var(--surf,white)] content-stretch drop-shadow-[0px_1px_1px_#0f16230f] flex h-[32px] items-center px-[12px] relative rounded-[7px] shrink-0" label="Calendar" selected />
          </div>
          <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="461:5650" data-name="Button · New appointment">
            <div className="relative shrink-0 size-[18px]" data-node-id="I461:5650;359:16" data-name="Icon/plus">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPlus} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I461:5650;359:18">
              New appointment
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[14px] items-start overflow-clip px-[18px] py-[16px] relative rounded-[12px] shrink-0 w-full" data-node-id="461:5660" data-name="Calendar bar">
        <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="461:5661" data-name="Top">
          <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="461:5662" data-name="Nav">
            <div className="flex items-center justify-center relative shrink-0" data-node-id="461:5663">
              <div className="flex-none rotate-180">
                <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px]" data-name="Button ·">
                  <div className="relative shrink-0 size-[16px]" data-node-id="I461:5663;359:40" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
                  </div>
                </div>
              </div>
            </div>
            <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" label="Today" showIcon={false} size="Small" variant="Secondary" />
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="461:5672" data-name="Button ·">
              <div className="relative shrink-0 size-[16px]" data-node-id="I461:5672;359:40" data-name="Leading icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
              </div>
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start justify-center min-w-px not-italic relative whitespace-nowrap" data-node-id="461:5677" data-name="Title">
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5678">
              Friday, 18 December
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5679">
              2026
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="461:5680" data-name="Right">
            <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[170px]" data-node-id="461:5681" data-name="Input · 12/15/2026">
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I461:5681;361:48" data-name="Field">
                <div className="relative shrink-0 size-[18px]" data-node-id="I461:5681;361:49" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I461:5681;361:52">
                  12/15/2026
                </p>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[170px]" data-node-id="461:5694" data-name="Input · Downtown">
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I461:5694;361:48" data-name="Field">
                <div className="relative shrink-0 size-[18px]" data-node-id="I461:5694;361:49" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon4} />
                </div>
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I461:5694;361:52">
                  Downtown
                </p>
                <div className="relative shrink-0 size-[18px]" data-node-id="I461:5694;366:171" data-name="Trailing icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex gap-[6px] items-center not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="461:5708" data-name="Week">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px]" data-node-id="461:5709" data-name="Day Sun">
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5710">
              Sun
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5711">
              13
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5712">
              No appts
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px]" data-node-id="461:5713" data-name="Day Mon">
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5714">
              Mon
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5715">
              14
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5716">
              14 appts
            </p>
          </div>
          <div className="border border-[var(--pri-l,#bcdcff)] border-solid content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px]" data-node-id="461:5717" data-name="Day Tue">
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5718">
              Tue
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5719">
              15
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5720">
              18 appts
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px]" data-node-id="461:5721" data-name="Day Wed">
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5722">
              Wed
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5723">
              16
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5724">
              16 appts
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px]" data-node-id="461:5725" data-name="Day Thu">
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5726">
              Thu
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5727">
              17
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5728">
              12 appts
            </p>
          </div>
          <div className="bg-[var(--pri,#0059c8)] content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px] text-[color:var(--pri-ink,white)]" data-node-id="461:5729" data-name="Day Fri">
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[length:var(--fs-sm,13px)]" data-node-id="461:5730">
              Fri
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[length:var(--fs-lg,16px)]" data-node-id="461:5731">
              18
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[length:var(--fs-xs,12px)]" data-node-id="461:5732">
              No appts
            </p>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-px items-center min-w-px px-[4px] py-[8px] relative rounded-[10px]" data-node-id="461:5733" data-name="Day Sat">
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="461:5734">
              Sat
            </p>
            <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="461:5735">
              19
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)]" data-node-id="461:5736">
              9 appts
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="461:5737" data-name="Closed">
        <div className="content-stretch flex flex-col items-center px-[24px] py-[48px] relative shrink-0 w-full" data-node-id="461:5751" data-name="Empty">
          <div className="content-stretch flex flex-col gap-[10px] items-center px-[20px] py-[40px] relative shrink-0 w-[440px]" data-node-id="461:5738" data-name="Empty State">
            <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[52px]" data-node-id="I461:5738;362:126" data-name="Icon box">
              <div className="relative shrink-0 size-[24px]" data-node-id="I461:5738;362:127" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="I461:5738;362:130">
              The branch is closed this day
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] text-center whitespace-nowrap" data-node-id="I461:5738;362:131">
              No opening hours are set for this weekday.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
