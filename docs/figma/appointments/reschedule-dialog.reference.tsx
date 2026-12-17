const assetPathPrefix = "../../../src/assets/appointments";
const imgLeadingIcon = `${assetPathPrefix}/1d49f1169285e40a.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/23a1f34b37ddc8c6.svg`;
const imgIcon = `${assetPathPrefix}/ef8ea5b207a8fba3.svg`;
const imgTrailingIcon = `${assetPathPrefix}/947bd955dec6dbeb.svg`;
const imgTrailingIcon1 = `${assetPathPrefix}/05111629041cc66d.svg`;

type ButtonProps = {
  className?: string;
  icon?: React.ReactNode | null;
  label?: string;
  showIcon?: boolean;
  size?: "Medium";
  state?: "Default";
  variant?: "Primary" | "Secondary";
};

function Button({ className, icon = null, label = "Button", showIcon = true, size = "Medium", state = "Default", variant = "Primary" }: ButtonProps) {
  const isPrimaryAndMediumAndDefault = variant === "Primary" && size === "Medium" && state === "Default";
  const isSecondaryAndMediumAndDefault = variant === "Secondary" && size === "Medium" && state === "Default";
  return (
    <div className={className || `border border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] ${isSecondaryAndMediumAndDefault ? "bg-[var(--surf,white)] border-[var(--line2,#d2d7de)]" : "bg-[var(--pri,#0059c8)] border-[var(--pri,#0059c8)]"}`} id={isSecondaryAndMediumAndDefault ? "node-359_51" : "node-359_15"}>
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
      {isSecondaryAndMediumAndDefault &&
        showIcon &&
        (icon || (
          <div className="relative shrink-0 size-[18px]" data-node-id="359:52" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
          </div>
        ))}
      {isSecondaryAndMediumAndDefault && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="359:54">
          {label}
        </p>
      )}
    </div>
  );
}

export default function DialogRescheduleAppointment() {
  return (
    <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shadow-[0px_16px_40px_0px_#0f17292e] size-full" data-node-id="464:9135" data-name="Dialog · Reschedule appointment">
      <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[12px] items-center pb-[14px] pl-[22px] pr-[16px] pt-[18px] relative shrink-0 w-full" data-node-id="464:9136" data-name="Header">
        <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative" data-node-id="464:9137" data-name="Title">
          <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="464:9138">
            Reschedule appointment
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="464:9139">
            Nour Ibrahim with Dr. Sara Fawzy. Currently Tue, Dec 15, 11:00. The new time must pass the same checks as a new booking.
          </p>
        </div>
        <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="464:9140" data-name="Icon button · x">
          <div className="relative shrink-0 size-[18px]" data-node-id="I464:9140;360:39" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[16px] items-start px-[22px] py-[20px] relative shrink-0 w-full" data-node-id="464:9145" data-name="Body">
        <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="464:9090" data-name="Date and time">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative" data-node-id="464:9091" data-name="Input · New date">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I464:9091;361:47">
              New date
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I464:9091;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I464:9091;361:52">
                12/16/2026
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I464:9091;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px relative" data-node-id="464:9104" data-name="Input · New start time (20 min)">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I464:9104;361:47">
              New start time (20 min)
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I464:9104;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I464:9104;361:52">
                11:40
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I464:9104;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon1} />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="464:9069" data-name="Free slots">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:9070">
            Free slots on Wed, Dec 16
          </p>
          <div className="content-center flex flex-wrap gap-[8px] items-center relative shrink-0 w-full" data-node-id="464:9071" data-name="Slots">
            <div className="border border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="464:9072" data-name="Slot 09:00">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:9073">
                09:00
              </p>
            </div>
            <div className="border border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="464:9074" data-name="Slot 09:20">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:9075">
                09:20
              </p>
            </div>
            <div className="border border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="464:9076" data-name="Slot 10:40">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:9077">
                10:40
              </p>
            </div>
            <div className="border border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="464:9078" data-name="Slot 11:00">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:9079">
                11:00
              </p>
            </div>
            <div className="bg-[var(--pri-w,#e8f2ff)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="464:9080" data-name="Slot 11:40">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:9081">
                11:40
              </p>
            </div>
            <div className="border border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="464:9082" data-name="Slot 12:20">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:9083">
                12:20
              </p>
            </div>
            <div className="border border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="464:9084" data-name="Slot 14:00">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:9085">
                14:00
              </p>
            </div>
            <div className="border border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="464:9086" data-name="Slot 14:20">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:9087">
                14:20
              </p>
            </div>
            <div className="border border-[var(--line2,#d2d7de)] border-solid content-stretch flex items-center px-[12px] py-[6px] relative rounded-[8px] shrink-0" data-node-id="464:9088" data-name="Slot 15:40">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:9089">
                15:40
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="464:9116" data-name="Input · Reason">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I464:9116;361:47">
            Reason
          </p>
          <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-start overflow-clip pt-[10px] px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I464:9116;361:48" data-name="Field">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I464:9116;361:52">
              Patient asked for the next day.
            </p>
          </div>
        </div>
      </div>
      <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[8px] items-center justify-end px-[22px] py-[14px] relative shrink-0 w-full" data-node-id="464:9146" data-name="Footer">
        <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" label="Cancel" showIcon={false} variant="Secondary" />
        <Button className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" label="Reschedule" showIcon={false} />
      </div>
    </div>
  );
}
