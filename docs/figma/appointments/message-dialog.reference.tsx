const assetPathPrefix = "../../../src/assets/appointments";
const imgLeadingIcon = `${assetPathPrefix}/1d49f1169285e40a.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/23a1f34b37ddc8c6.svg`;
const imgIcon = `${assetPathPrefix}/ef8ea5b207a8fba3.svg`;
const imgTrailingIcon = `${assetPathPrefix}/05111629041cc66d.svg`;
const imgLeadingIcon2 = `${assetPathPrefix}/2833aa4fdff5e053.svg`;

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

export default function DialogSendMessageToPatient() {
  return (
    <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shadow-[0px_16px_40px_0px_#0f17292e] size-full" data-node-id="496:13184" data-name="Dialog · Send message to patient">
      <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[12px] items-center pb-[14px] pl-[22px] pr-[16px] pt-[18px] relative shrink-0 w-full" data-node-id="496:13185" data-name="Header">
        <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative" data-node-id="496:13186" data-name="Title">
          <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="496:13187">
            Send message to patient
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="496:13188">
            Nour Ibrahim · Tue, Dec 15, 11:00 · Dr. Sara Fawzy
          </p>
        </div>
        <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="496:13189" data-name="Icon button · x">
          <div className="relative shrink-0 size-[18px]" data-node-id="I496:13189;360:39" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[16px] items-start px-[22px] py-[20px] relative shrink-0 w-full" data-node-id="496:13194" data-name="Body">
        <div className="content-start flex flex-wrap gap-[16px] items-start relative shrink-0 w-full" data-node-id="496:13142" data-name="Fields">
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[289px]" data-node-id="496:13143" data-name="Input · Channel">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I496:13143;361:47">
              Channel
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I496:13143;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I496:13143;361:52">
                WhatsApp
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I496:13143;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)] w-[min-content]" data-node-id="I496:13143;361:53">
              Goes to +20 128 774 0093
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[289px]" data-node-id="496:13155" data-name="Input · Start from">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I496:13155;361:47">
              Start from
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I496:13155;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I496:13155;361:52">
                Doctor running late
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I496:13155;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="496:13167" data-name="Message">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="496:13168">
            Message
          </p>
          <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex flex-col h-[120px] items-start px-[12px] py-[10px] relative rounded-[8px] shrink-0 w-full" data-node-id="496:13169" data-name="Text area">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-full" data-node-id="496:13170">
              Hello Nour, Dr. Sara Fawzy is running about 30 minutes late today. Sorry for the wait. Al Noor Medical Group
            </p>
          </div>
          <div className="[word-break:break-word] content-stretch flex font-['Inter:Regular'] font-normal gap-[8px] items-center leading-[1.4] not-italic relative shrink-0 text-[length:var(--fs-sm,13px)] w-full" data-node-id="496:13171" data-name="Helper">
            <p className="flex-[1_0_0] min-w-px relative text-[color:var(--ink2,#566070)]" data-node-id="496:13172">
              Up to 500 characters. The patient sees it exactly as written.
            </p>
            <p className="relative shrink-0 text-[color:var(--ink3,#646e7f)] whitespace-nowrap" data-node-id="496:13173">
              108 / 500
            </p>
          </div>
        </div>
      </div>
      <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[8px] items-center justify-end px-[22px] py-[14px] relative shrink-0 w-full" data-node-id="496:13195" data-name="Footer">
        <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" label="Cancel" showIcon={false} variant="Secondary" />
        <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="496:13178" data-name="Button · Send now">
          <div className="relative shrink-0 size-[18px]" data-node-id="I496:13178;359:16" data-name="Leading icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
          </div>
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I496:13178;359:18">
            Send now
          </p>
        </div>
      </div>
    </div>
  );
}
