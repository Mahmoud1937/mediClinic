const assetPathPrefix = "../../../src/assets/appointments";
const imgIconPlus = `${assetPathPrefix}/3131e4dbda9253f1.svg`;
const imgIconSearch = `${assetPathPrefix}/f6b92c026b6c1e83.svg`;
const imgIcon = `${assetPathPrefix}/664d43148962cda5.svg`;
const imgIconCal = `${assetPathPrefix}/2dfcb9d0de69b04f.svg`;
const imgTrailingIcon = `${assetPathPrefix}/05111629041cc66d.svg`;
const imgIcon1 = `${assetPathPrefix}/81d083276adc081b.svg`;
const imgIconPlus1 = `${assetPathPrefix}/216e0de8dee08593.svg`;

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
    <div className="content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[28px] px-[32px] relative size-full" data-node-id="460:4642" data-name="Page">
      <div className="content-stretch flex gap-[16px] items-end relative shrink-0 w-full" data-node-id="460:4653" data-name="Page header">
        <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="460:4654" data-name="Title">
          <p className="font-['Inter:Bold'] font-bold leading-[1.15] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-2xl,28px)] tracking-[-0.28px]" data-node-id="460:4655">
            Appointments
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[1.45] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="460:4656">
            Planned reservations. The visit itself is a separate record created at check-in.
          </p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="462:13171" data-name="Actions">
          <div className="bg-[var(--surf2,#f0f2f5)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[2px] items-center p-[4px] relative rounded-[10px] shrink-0" data-node-id="462:13172" data-name="Segmented">
            <SegmentItem className="bg-[var(--surf,white)] content-stretch drop-shadow-[0px_1px_1px_#0f16230f] flex h-[32px] items-center px-[12px] relative rounded-[7px] shrink-0" label="List" selected />
            <SegmentItem className="content-stretch flex h-[32px] items-center px-[12px] relative rounded-[7px] shrink-0" label="Calendar" />
          </div>
          <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="462:13175" data-name="Button · New appointment">
            <div className="relative shrink-0 size-[18px]" data-node-id="I462:13175;359:16" data-name="Icon/plus">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPlus} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I462:13175;359:18">
              New appointment
            </p>
          </div>
        </div>
      </div>
      <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="460:4704" data-name="Search and filters">
        <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[2px] items-center px-[18px] relative shrink-0 w-full" data-node-id="460:4705" data-name="Status tabs">
          <FilterTab className="border-[var(--pri,#0059c8)] border-b-2 border-solid content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="0" label="All" selected />
          <FilterTab className="content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="0" label="Pending approval" />
          <FilterTab className="content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="0" />
          <FilterTab className="content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="0" label="Needs reschedule" tone="Warn" />
          <FilterTab className="content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="0" label="Cancelled" />
          <FilterTab className="content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="0" label="No-show" tone="Critical" />
          <FilterTab className="content-stretch flex gap-[6px] items-center px-[10px] py-[12px] relative shrink-0" count="0" label="Completed" />
        </div>
        <div className="content-stretch flex gap-[8px] items-center px-[18px] py-[14px] relative shrink-0 w-full" data-node-id="462:13841" data-name="Filters">
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[335px]" data-node-id="462:13842" data-name="Input · Search patient or MRN">
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I462:13842;361:48" data-name="Field">
              <div className="relative shrink-0 size-[18px]" data-node-id="I462:13842;361:49" data-name="Icon/search">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSearch} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I462:13842;361:52">
                Search patient or MRN
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[4px] items-center justify-center relative shrink-0 w-[250px]" data-node-id="462:13843" data-name="Day navigator">
            <div className="flex items-center justify-center relative shrink-0" data-node-id="462:13844">
              <div className="flex-none rotate-180">
                <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] size-[40px]" data-name="Icon button · chev">
                  <div className="relative shrink-0 size-[18px]" data-node-id="I462:13844;360:39" data-name="Icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
                  </div>
                </div>
              </div>
            </div>
            <div className="border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[8px] h-[40px] items-center px-[12px] relative rounded-[8px] shrink-0 w-[178px]" data-node-id="462:13845" data-name="Date">
              <div className="relative shrink-0 size-[16px]" data-node-id="462:13846" data-name="Icon/cal">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="462:13847">
                Today · Tue, Dec 15
              </p>
            </div>
            <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="462:13848" data-name="Icon button · chev">
              <div className="relative shrink-0 size-[18px]" data-node-id="I462:13848;360:39" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[158px]" data-node-id="462:13849" data-name="Input · Today">
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I462:13849;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I462:13849;361:52">
                Today
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I462:13849;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[158px]" data-node-id="462:13850" data-name="Input · Today">
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I462:13850;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I462:13850;361:52">
                All doctors
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I462:13850;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[158px]" data-node-id="462:13851" data-name="Input · Today">
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I462:13851;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I462:13851;361:52">
                All sources
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I462:13851;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="460:4735" data-name="Empty">
        <div className="content-stretch flex flex-col items-center px-[24px] py-[48px] relative shrink-0 w-full" data-node-id="460:4749" data-name="Empty">
          <div className="content-stretch flex flex-col gap-[10px] items-center px-[20px] py-[40px] relative shrink-0 w-[440px]" data-node-id="460:4736" data-name="Empty State">
            <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex items-center justify-center overflow-clip relative rounded-[14px] shrink-0 size-[52px]" data-node-id="I460:4736;362:126" data-name="Icon box">
              <div className="relative shrink-0 size-[24px]" data-node-id="I460:4736;362:127" data-name="Icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="I460:4736;362:130">
              No appointments yet
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] text-center whitespace-nowrap" data-node-id="I460:4736;362:131">{`Book the first appointment from here or from a patient's record.`}</p>
            <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="I460:4736;362:132" data-name="Action">
              <div className="relative shrink-0 size-[18px]" data-node-id="I460:4736;362:132;359:16" data-name="Icon/plus">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPlus1} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I460:4736;362:132;359:18">
                New appointment
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
