const assetPathPrefix = "../../../src/assets/appointments";
const imgLeadingIcon = `${assetPathPrefix}/23a1f34b37ddc8c6.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/1d49f1169285e40a.svg`;
const imgIcon = `${assetPathPrefix}/ef8ea5b207a8fba3.svg`;

type ButtonProps = {
  className?: string;
  icon?: React.ReactNode | null;
  label?: string;
  showIcon?: boolean;
  size?: "Medium";
  state?: "Default";
  variant?: "Secondary" | "Danger";
};

function Button({ className, icon = null, label = "Button", showIcon = true, size = "Medium", state = "Default", variant = "Secondary" }: ButtonProps) {
  const isDangerAndMediumAndDefault = variant === "Danger" && size === "Medium" && state === "Default";
  const isSecondaryAndMediumAndDefault = variant === "Secondary" && size === "Medium" && state === "Default";
  return (
    <div className={className || `border border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] ${isDangerAndMediumAndDefault ? "bg-[var(--crit,#b42324)] border-[var(--crit,#b42324)]" : "bg-[var(--surf,white)] border-[var(--line2,#d2d7de)]"}`} id={isDangerAndMediumAndDefault ? "node-359_123" : "node-359_51"}>
      {isSecondaryAndMediumAndDefault &&
        showIcon &&
        (icon || (
          <div className="relative shrink-0 size-[18px]" data-node-id="359:52" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
          </div>
        ))}
      {isSecondaryAndMediumAndDefault && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="359:54">
          {label}
        </p>
      )}
      {isDangerAndMediumAndDefault &&
        showIcon &&
        (icon || (
          <div className="relative shrink-0 size-[18px]" data-node-id="359:124" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
          </div>
        ))}
      {isDangerAndMediumAndDefault && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="359:126">
          {label}
        </p>
      )}
    </div>
  );
}

export default function DialogRejectThisRequest() {
  return (
    <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shadow-[0px_16px_40px_0px_#0f17292e] size-full" data-node-id="464:9548" data-name="Dialog · Reject this request?">
      <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[12px] items-center pb-[14px] pl-[22px] pr-[16px] pt-[18px] relative shrink-0 w-full" data-node-id="464:9549" data-name="Header">
        <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative" data-node-id="464:9550" data-name="Title">
          <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="464:9551">
            Reject this request?
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="464:9552">
            Youssef Ali, Tue, Dec 15, 10:30. Rejected requests become Cancelled and the patient is told.
          </p>
        </div>
        <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="464:9553" data-name="Icon button · x">
          <div className="relative shrink-0 size-[18px]" data-node-id="I464:9553;360:39" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start px-[22px] py-[20px] relative shrink-0 w-full" data-node-id="464:9558" data-name="Body">
        <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="464:9529" data-name="Input · Reason">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I464:9529;361:63">
            Reason
          </p>
          <div className="bg-[var(--surf,white)] border-[1.5px] border-[var(--crit,#b42324)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-start overflow-clip pt-[10px] px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I464:9529;361:64" data-name="Field">
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[16px] text-[color:var(--ink3,#646e7f)]" data-node-id="I464:9529;361:68">
              ​
            </p>
          </div>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--crit,#b42324)] text-[length:var(--fs-xs,12px)] w-[min-content]" data-node-id="I464:9529;361:69">
            Give a reason for the patient record.
          </p>
        </div>
      </div>
      <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[8px] items-center justify-end px-[22px] py-[14px] relative shrink-0 w-full" data-node-id="464:9559" data-name="Footer">
        <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" label="Cancel" showIcon={false} />
        <Button className="bg-[var(--crit,#b42324)] border border-[var(--crit,#b42324)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" label="Reject" showIcon={false} variant="Danger" />
      </div>
    </div>
  );
}
