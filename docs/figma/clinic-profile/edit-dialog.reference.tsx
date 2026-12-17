const assetPathPrefix = "../../../src/assets/clinic-profile";
const imgLeadingIcon = `${assetPathPrefix}/1d49f1169285e40a.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/23a1f34b37ddc8c6.svg`;
const imgLeadingIcon2 = `${assetPathPrefix}/d6adb1dd056fb903.svg`;
const imgTrailingIcon = `${assetPathPrefix}/d2d68a9c722eb744.svg`;
const imgIcon = `${assetPathPrefix}/ef8ea5b207a8fba3.svg`;
const imgIconUpload = `${assetPathPrefix}/b0c8620b416fbc3b.svg`;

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

type InputProps = {
  className?: string;
  helper?: string;
  icon?: React.ReactNode | null;
  label?: string;
  showHelper?: boolean;
  showIcon?: boolean;
  showLabel?: boolean;
  showTrailingIcon?: boolean;
  state?: "Default";
  trailingIcon?: React.ReactNode | null;
  value?: string;
};

function Input({ className, helper = "Helper text", icon = null, label = "Label", showHelper = false, showIcon = true, showLabel = true, showTrailingIcon = false, state = "Default", trailingIcon = null, value = "Search patients…" }: InputProps) {
  return (
    <div className={className || "content-stretch flex flex-col gap-[6px] items-start relative w-[320px]"} data-node-id="361:46">
      {showLabel && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="361:47">
          {label}
        </p>
      )}
      <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="361:48" data-name="Field">
        {showIcon &&
          (icon || (
            <div className="relative shrink-0 size-[18px]" data-node-id="361:49" data-name="Leading icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
            </div>
          ))}
        <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="361:52">
          {value}
        </p>
        {showTrailingIcon &&
          (trailingIcon || (
            <div className="relative shrink-0 size-[18px]" data-node-id="366:171" data-name="Trailing icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
            </div>
          ))}
      </div>
      {showHelper && (
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="361:53">
          {helper}
        </p>
      )}
    </div>
  );
}

export default function DialogEditClinicProfile() {
  return (
    <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shadow-[0px_16px_40px_0px_#0f17292e] size-full" data-node-id="513:23442" data-name="Dialog · Edit clinic profile">
      <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[12px] items-center pb-[14px] pl-[22px] pr-[16px] pt-[18px] relative shrink-0 w-full" data-node-id="513:23443" data-name="Header">
        <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="513:23444" data-name="Title">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="513:23445">
            Edit clinic profile
          </p>
        </div>
        <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="513:23446" data-name="Icon button · x">
          <div className="relative shrink-0 size-[18px]" data-node-id="I513:23446;360:39" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-col items-start px-[22px] py-[20px] relative shrink-0 w-full" data-node-id="513:23451" data-name="Body">
        <div className="content-start flex flex-wrap gap-[16px] items-start relative shrink-0 w-full" data-node-id="513:23433" data-name="Fields">
          <Input className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[268px]" label="Clinic name" showIcon={false} value="Al Noor Medical Group" />
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[268px]" data-node-id="513:23403" data-name="Input · Slug">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I513:23403;361:47">
              Slug
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I513:23403;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I513:23403;361:52">
                al-noor
              </p>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)] w-[min-content]" data-node-id="I513:23403;361:53">
              Lowercase letters, numbers and hyphens. Must be unique across Clinic.
            </p>
          </div>
          <Input className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[268px]" label="Phone" showIcon={false} value="+20 2 5550 1100" />
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[268px]" data-node-id="513:23425" data-name="Logo">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="513:23426">
              Logo
            </p>
            <div className="bg-[var(--surf2,#f0f2f5)] border border-[var(--line2,#d2d7de)] border-dashed content-stretch flex gap-[10px] items-center px-[16px] py-[14px] relative rounded-[10px] shrink-0 w-full" data-node-id="513:23427" data-name="Drop zone">
              <div className="relative shrink-0 size-[18px]" data-node-id="513:23428" data-name="Icon/upload">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUpload} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="513:23430">
                Choose a file
              </p>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="513:23431">
                or drop it here
              </p>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="513:23432">
              PNG, JPG, SVG or WebP, under 400 KB.
            </p>
          </div>
        </div>
      </div>
      <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[8px] items-center justify-end px-[22px] py-[14px] relative shrink-0 w-full" data-node-id="513:23452" data-name="Footer">
        <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" label="Cancel" showIcon={false} variant="Secondary" />
        <Button className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" label="Save changes" showIcon={false} />
      </div>
    </div>
  );
}