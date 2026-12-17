const assetPathPrefix = "../../../src/assets/appointments";
const imgLeadingIcon = `${assetPathPrefix}/1d49f1169285e40a.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/23a1f34b37ddc8c6.svg`;
const imgDot = `${assetPathPrefix}/c9ca50dfbd23dfb3.svg`;
const imgIcon = `${assetPathPrefix}/ef8ea5b207a8fba3.svg`;
const imgIconSearch = `${assetPathPrefix}/f6b92c026b6c1e83.svg`;
const imgIconUserplus = `${assetPathPrefix}/be5976f641b65974.svg`;
const imgTrailingIcon = `${assetPathPrefix}/05111629041cc66d.svg`;
const imgTrailingIcon1 = `${assetPathPrefix}/947bd955dec6dbeb.svg`;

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

type BadgeProps = {
  className?: string;
  label?: string;
  showDot?: boolean;
  tone?: "Info";
};

function Badge({ className, label = "Status", showDot = true, tone = "Info" }: BadgeProps) {
  return (
    <div className={className || "bg-[var(--pri-w,#e8f2ff)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)]"} data-node-id="360:55">
      {showDot && (
        <div className="relative shrink-0 size-[6px]" data-node-id="360:56" data-name="Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
        </div>
      )}
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:57">
        {label}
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

export default function DialogNewAppointment() {
  return (
    <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shadow-[0px_16px_40px_0px_#0f17292e] size-full" data-node-id="463:6001" data-name="Dialog · New appointment">
      <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[12px] items-center pb-[14px] pl-[22px] pr-[16px] pt-[18px] relative shrink-0 w-full" data-node-id="463:6002" data-name="Header">
        <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px not-italic relative" data-node-id="463:6003" data-name="Title">
          <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="463:6004">
            New appointment
          </p>
          <p className="font-['Inter:Regular'] font-normal leading-[1.4] min-w-full relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="463:6005">
            Book a patient with a doctor. The patient gets a confirmation message.
          </p>
        </div>
        <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="463:6006" data-name="Icon button · x">
          <div className="relative shrink-0 size-[18px]" data-node-id="I463:6006;360:39" data-name="Icon">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip px-[22px] py-[20px] relative w-full" data-node-id="463:6011" data-name="Body">
        <div className="content-stretch flex items-center pt-[4px] relative shrink-0 w-full" data-node-id="463:5886" data-name="Section · PATIENT">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="463:5887">
            PATIENT
          </p>
        </div>
        <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="463:5838" data-name="Patient field">
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-full" data-node-id="463:5839" data-name="Input · Patient">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I463:5839;361:55">
              Patient
            </p>
            <div className="bg-[var(--surf,white)] border-2 border-[var(--focus,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I463:5839;361:56" data-name="Field">
              <div className="relative shrink-0 size-[18px]" data-node-id="I463:5839;361:57" data-name="Icon/search">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSearch} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="I463:5839;361:60">
                mon
              </p>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)] w-[min-content]" data-node-id="I463:5839;361:61">
              Search by name, MRN, phone or national ID
            </p>
          </div>
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[2px] items-start overflow-clip p-[6px] relative rounded-[12px] shadow-[0px_8px_24px_0px_#0f17291f] shrink-0 w-full" data-node-id="463:5854" data-name="Options">
            <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex gap-[10px] items-center px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="463:5855" data-name="Option · Mona Adel">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="MA" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="463:5858" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="463:5859">
                  Mona Adel
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="463:5860">
                  MRN-010231 · +20 100 555 0142
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="463:5861" data-name="Option · Mona Samir">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="MS" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="463:5864" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="463:5865">
                  Mona Samir
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="463:5866">
                  MRN-010377 · +20 111 482 9930
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="463:5867" data-name="Option · Monir Fathy">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="MF" />
              <div className="[word-break:break-word] content-stretch flex flex-col gap-[2px] items-start not-italic relative shrink-0 whitespace-nowrap" data-node-id="463:5870" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="463:5871">
                  Monir Fathy
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="463:5872">
                  MRN-010412 · +20 122 008 6612
                </p>
              </div>
            </div>
            <div className="bg-[var(--line,#e3e6eb)] h-px relative shrink-0 w-full" data-node-id="463:5873" data-name="Divider" />
            <div className="content-stretch flex gap-[10px] items-center px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="463:5874" data-name="Option · Register new patient">
              <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" data-node-id="463:5875" data-name="Icon">
                <div className="relative shrink-0 size-[16px]" data-node-id="463:5876" data-name="Icon/userplus">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUserplus} />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="463:5880" data-name="Text">
                <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="463:5881">
                  Register new patient
                </p>
                <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="463:5882">
                  Not in the list? Add them here
                </p>
              </div>
              <Badge className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="New patient" showDot={false} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-center pt-[4px] relative shrink-0 w-full" data-node-id="463:5888" data-name="Section · DOCTOR AND VISIT">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="463:5889">
            DOCTOR AND VISIT
          </p>
        </div>
        <div className="content-start flex flex-wrap gap-[16px_20px] items-start relative shrink-0 w-full" data-node-id="463:5938" data-name="Fields">
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[344px]" data-node-id="463:5890" data-name="Input · Branch">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I463:5890;361:47">
              Branch
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I463:5890;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I463:5890;361:52">
                Downtown
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I463:5890;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[344px]" data-node-id="463:5902" data-name="Input · Doctor">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I463:5902;361:47">
              Doctor
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I463:5902;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I463:5902;361:52">
                Dr. Karim Nabil · Dermatology
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I463:5902;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[344px]" data-node-id="463:5914" data-name="Input · Visit type">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I463:5914;361:47">
              Visit type
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I463:5914;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I463:5914;361:52">
                Examination
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I463:5914;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)] w-[min-content]" data-node-id="I463:5914;361:53">
              Only enabled visit types.
            </p>
          </div>
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[344px]" data-node-id="463:5926" data-name="Input · Requested service">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I463:5926;361:47">
              Requested service
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I463:5926;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I463:5926;361:52">
                None
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I463:5926;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-xs,12px)] w-[min-content]" data-node-id="I463:5926;361:53">
              When chosen, its duration sets the slot length.
            </p>
          </div>
        </div>
        <div className="content-stretch flex items-center pt-[4px] relative shrink-0 w-full" data-node-id="463:5939" data-name="Section · DATE AND TIME">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="463:5940">
            DATE AND TIME
          </p>
        </div>
        <div className="content-start flex flex-wrap gap-[16px_20px] items-start relative shrink-0 w-full" data-node-id="463:5966" data-name="Fields">
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[344px]" data-node-id="463:5941" data-name="Input · Date">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I463:5941;361:47">
              Date
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I463:5941;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I463:5941;361:52">
                12/15/2026
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I463:5941;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon1} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[344px]" data-node-id="463:5954" data-name="Input · Start time (20 min slots)">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I463:5954;361:47">
              Start time (20 min slots)
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I463:5954;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I463:5954;361:52">
                Choose a free slot…
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I463:5954;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
          </div>
        </div>
        <div className="content-stretch flex items-center pt-[4px] relative shrink-0 w-full" data-node-id="463:5967" data-name="Section · PAYMENT AND NOTES">
          <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="463:5968">
            PAYMENT AND NOTES
          </p>
        </div>
        <div className="content-start flex flex-wrap gap-[16px_20px] items-start relative shrink-0 w-full" data-node-id="463:5992" data-name="Fields">
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[347px]" data-node-id="463:5969" data-name="Input · Payer">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I463:5969;361:47">
              Payer
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I463:5969;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I463:5969;361:52">
                Self-pay
              </p>
              <div className="relative shrink-0 size-[18px]" data-node-id="I463:5969;366:171" data-name="Trailing icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgTrailingIcon} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[347px]" data-node-id="463:5981" data-name="Input · Notes">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I463:5981;361:47">
              Notes
            </p>
            <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I463:5981;361:48" data-name="Field">
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I463:5981;361:52">
                Optional
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[8px] items-center justify-end px-[22px] py-[14px] relative shrink-0 w-full" data-node-id="463:6012" data-name="Footer">
        <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" label="Cancel" showIcon={false} variant="Secondary" />
        <Button className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" label="Book appointment" showIcon={false} />
      </div>
    </div>
  );
}
