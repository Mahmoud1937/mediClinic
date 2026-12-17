const assetPathPrefix = "../../../src/assets/appointments";
const imgLeadingIcon = `${assetPathPrefix}/1d49f1169285e40a.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/23a1f34b37ddc8c6.svg`;
const imgIcon = `${assetPathPrefix}/ef8ea5b207a8fba3.svg`;
const imgLeadingIcon2 = `${assetPathPrefix}/fba2a9307570ddf1.svg`;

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

export default function DialogApproveThisRequest() {
  return (
    <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shadow-[0px_16px_40px_0px_#0f17292e] size-full" data-node-id="464:9720" data-name="Dialog · Approve this request?">
      <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[12px] items-center pb-[14px] pl-[22px] pr-[16px] pt-[18px] relative shrink-0 w-full" data-node-id="464:9721" data-name="Header">
        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="464:9722" data-name="Title">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="464:9723">
            Approve this request?
          </p>
        </div>
        <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="464:9724" data-name="Icon button · x">
          <div className="relative shrink-0 size-[18px]" data-node-id="I464:9724;360:39" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start px-[22px] py-[20px] relative shrink-0 w-full" data-node-id="464:9729" data-name="Body">
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-full" data-node-id="464:9710">
          Youssef Ali, Tue, Dec 15, 10:30 with Dr. Hany Samir. The appointment becomes Confirmed and a confirmation message is queued.
        </p>
      </div>
      <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[8px] items-center justify-end px-[22px] py-[14px] relative shrink-0 w-full" data-node-id="464:9730" data-name="Footer">
        <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" label="Cancel" showIcon={false} variant="Secondary" />
        <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="464:9715" data-name="Button · Approve">
          <div className="relative shrink-0 size-[18px]" data-node-id="I464:9715;359:16" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I464:9715;359:18">
            Approve
          </p>
        </div>
      </div>
    </div>
  );
}
