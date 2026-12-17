const assetPathPrefix = "../../../src/assets/clinic-profile";
const imgLeadingIcon = `${assetPathPrefix}/1d49f1169285e40a.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/23a1f34b37ddc8c6.svg`;
const imgLeadingIcon2 = `${assetPathPrefix}/d6adb1dd056fb903.svg`;
const imgTrailingIcon = `${assetPathPrefix}/d2d68a9c722eb744.svg`;
const imgIcon = `${assetPathPrefix}/aec966e3a3bd2842.svg`;
const imgDot = `${assetPathPrefix}/96232c348fbbcb6a.svg`;
const imgIconChev = `${assetPathPrefix}/c3df725bc9a003ca.svg`;
const imgIconSearch = `${assetPathPrefix}/919cf52fb517e9ce.svg`;
const imgIconPin = `${assetPathPrefix}/81dcc6b75666b1ba.svg`;
const imgIconDown = `${assetPathPrefix}/3c359610ed6c573c.svg`;
const imgIcon1 = `${assetPathPrefix}/0f1c2f4d29b2c6ab.svg`;
const imgIconBell = `${assetPathPrefix}/6e69252c196c7a79.svg`;
const imgMark = `${assetPathPrefix}/dd0a652310ba9495.svg`;
const imgIcon2 = `${assetPathPrefix}/171aa5d42c99d314.svg`;
const imgIcon3 = `${assetPathPrefix}/a3d17f1bcf6b8f3b.svg`;
const imgIcon4 = `${assetPathPrefix}/0bd4aeb46464ca3a.svg`;
const imgIcon5 = `${assetPathPrefix}/09ad250137d884b5.svg`;
const imgIcon6 = `${assetPathPrefix}/ddb9fd0eed801cdf.svg`;
const imgIcon7 = `${assetPathPrefix}/93ce80ca204fda02.svg`;
const imgIcon8 = `${assetPathPrefix}/7ebbaa4030f6e2d6.svg`;
const imgIcon9 = `${assetPathPrefix}/20f4f145244c489d.svg`;
const imgIcon10 = `${assetPathPrefix}/e61604e29e258c4e.svg`;
const imgIcon11 = `${assetPathPrefix}/29db7af2043768a8.svg`;
const imgIcon12 = `${assetPathPrefix}/6e995406281f4396.svg`;
const imgIcon13 = `${assetPathPrefix}/21def856093d1d2f.svg`;
const imgIcon14 = `${assetPathPrefix}/bfd0622e621a5f96.svg`;
const imgIcon15 = `${assetPathPrefix}/5e5ef77b29402417.svg`;
const imgIcon16 = `${assetPathPrefix}/b88d4b9d0075f318.svg`;
const imgIcon17 = `${assetPathPrefix}/b9bb5c24563e7de3.svg`;
const imgIcon18 = `${assetPathPrefix}/beb338ee0524751b.svg`;
const imgIcon19 = `${assetPathPrefix}/9d223e5416121101.svg`;
const imgIcon20 = `${assetPathPrefix}/5b26f034ba9b5e6c.svg`;
const imgIcon21 = `${assetPathPrefix}/8789a9e4d473423c.svg`;
const imgIcon22 = `${assetPathPrefix}/73a1d47447cb0e98.svg`;
const imgIcon23 = `${assetPathPrefix}/bdc07f71a5625fb1.svg`;
const imgIcon24 = `${assetPathPrefix}/4b345c5f020c9081.svg`;
const imgIcon25 = `${assetPathPrefix}/dbe28bd0f03187ad.svg`;
const imgIcon26 = `${assetPathPrefix}/845c4e83cf9dd1b8.svg`;
const imgIconTag = `${assetPathPrefix}/d6c1de1b3ce41eb8.svg`;
const imgIconPhone = `${assetPathPrefix}/5d5e9a0848512568.svg`;
const imgIconBuilding = `${assetPathPrefix}/d6b37c3bc0a629b4.svg`;
const imgLeadingIcon3 = `${assetPathPrefix}/bfe1d48d6d402a11.svg`;
const imgIconBuilding1 = `${assetPathPrefix}/7cc44bbf9c8722d6.svg`;
const imgIconInfo = `${assetPathPrefix}/5ea57412de793c04.svg`;
const imgIconList = `${assetPathPrefix}/8652b9f0c10eea50.svg`;
const imgIcon27 = `${assetPathPrefix}/ef8ea5b207a8fba3.svg`;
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

type AlertProps = {
  className?: string;
  description?: string;
  showTitle?: boolean;
  title?: string;
  tone?: "Critical";
};

function Alert({ className, description = "Short explanation of what happened and what to do next.", showTitle = true, title = "Alert title", tone = "Critical" }: AlertProps) {
  return (
    <div className={className || "bg-[var(--crit-w,#fde8e8)] border border-[var(--crit,#b4232459)] border-solid content-stretch flex gap-[12px] items-start px-[14px] py-[12px] relative rounded-[var(--r-md,10px)] w-[480px]"} data-node-id="361:100">
      <div className="relative shrink-0 size-[18px]" data-node-id="361:101" data-name="Icon">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
      </div>
      <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.45] min-w-px not-italic overflow-clip relative text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="361:104" data-name="Body">
        {showTitle && (
          <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 w-full" data-node-id="361:105">
            {title}
          </p>
        )}
        <p className="font-['Inter:Regular'] font-normal relative shrink-0 w-full" data-node-id="361:106">
          {description}
        </p>
      </div>
    </div>
  );
}

type AvatarProps = {
  className?: string;
  initials?: string;
  size?: "Small" | "Medium";
};

function Avatar({ className, initials = "SA", size = "Small" }: AvatarProps) {
  const isMedium = size === "Medium";
  return (
    <div className={className || `bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative ${isMedium ? "rounded-[17px] size-[34px]" : "rounded-[15px] size-[30px]"}`} id={isMedium ? "node-360_74" : "node-360_72"}>
      {size === "Small" && (
        <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="360:73">
          {initials}
        </p>
      )}
      {isMedium && (
        <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:75">
          {initials}
        </p>
      )}
    </div>
  );
}

type BadgeProps = {
  className?: string;
  label?: string;
  showDot?: boolean;
  tone?: "Good";
};

function Badge({ className, label = "Status", showDot = true, tone = "Good" }: BadgeProps) {
  return (
    <div className={className || "bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)]"} data-node-id="360:58">
      {showDot && (
        <div className="relative shrink-0 size-[6px]" data-node-id="360:59" data-name="Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
        </div>
      )}
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--good,#0b7a26)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:60">
        {label}
      </p>
    </div>
  );
}

type TopBarProps = {
  className?: string;
  branch?: string;
  currentPage?: string;
  parentPage?: string;
  showBranch?: boolean;
  showParent?: boolean;
};

function TopBar({ className, branch = "All branches", currentPage = "Dashboard", parentPage = "Patient messages", showBranch = true, showParent = false }: TopBarProps) {
  return (
    <div className={className || "bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[8px] h-[60px] items-center px-[16px] relative w-[1192px]"} data-node-id="427:3153" data-name="Top Bar">
      <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip relative" data-node-id="427:3154" data-name="Breadcrumbs">
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="427:3155">
          Al Noor Medical Group
        </p>
        <div className="relative shrink-0 size-[14px]" data-node-id="427:3156" data-name="Icon/chev">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChev} />
        </div>
        {showParent && (
          <div className="content-stretch flex gap-[6px] items-center overflow-clip relative shrink-0" data-node-id="551:27424" data-name="Parent crumb">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="551:27425">
              {parentPage}
            </p>
            <div className="relative shrink-0 size-[14px]" data-node-id="551:27426" data-name="Icon/chev">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChev} />
            </div>
          </div>
        )}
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
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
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

type LogoProps = {
  className?: string;
  type?: "Horizontal";
};

function Logo({ className, type = "Horizontal" }: LogoProps) {
  return (
    <div className={className || "content-stretch flex gap-[8px] items-center relative"} data-node-id="362:83">
      <div className="h-[48px] relative shrink-0 w-[56px]" data-node-id="362:84" data-name="Mark">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMark} />
      </div>
      <p className="[word-break:break-word] bg-clip-text font-['Inter:Extra_Bold'] font-extrabold leading-[normal] not-italic relative shrink-0 text-[30px] text-[transparent] tracking-[0.6px] whitespace-nowrap" data-node-id="362:92" style={{ backgroundImage: "linear-gradient(149.1809049804011deg, rgb(58, 217, 233) 13.139%, rgb(3, 166, 243) 33.577%, rgb(0, 117, 208) 53.285%, rgb(0, 69, 213) 71.533%, rgb(0, 34, 201) 86.131%)" }}>
        CLINIC
      </p>
    </div>
  );
}

export default function ClinicProfileDialogEditProfileErrors() {
  return (
    <div className="bg-[var(--bg,#f4f5f7)] content-stretch flex items-start relative size-full" data-node-id="513:23616" data-name="Clinic profile · Dialog · Edit profile · Errors">
      <div className="bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-r border-solid content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[248px]" data-node-id="513:23617" data-name="Sidebar">
        <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex h-[60px] items-center overflow-clip px-[14px] relative shrink-0 w-full" data-node-id="I513:23617;403:437" data-name="Header">
          <Logo className="content-stretch flex gap-[4.571px] h-[38px] items-center relative shrink-0 w-[133px]" />
        </div>
        <div className="content-stretch flex items-start justify-center overflow-clip pb-[4px] pt-[12px] px-[12px] relative shrink-0 w-full" data-node-id="I513:23617;403:448" data-name="Clinic">
          <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px overflow-clip p-[10px] relative rounded-[var(--r-md,10px)]" data-node-id="I513:23617;403:449" data-name="Clinic card">
            <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" initials="AN" size="Medium" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px not-italic overflow-clip relative whitespace-nowrap" data-node-id="I513:23617;403:452" data-name="Text">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:453">
                Al Noor Medical Group
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="I513:23617;403:454">
                Clinic Admin
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px overflow-x-clip overflow-y-auto pb-[12px] pt-[8px] px-[12px] relative w-full" data-node-id="I513:23617;403:455" data-name="Nav">
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:456" data-name="Dashboard">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:456;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:456;361:113">
              Dashboard
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="I513:23617;403:466" data-name="Group · Front desk">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="I513:23617;403:467">
              Front desk
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:468" data-name="Appointments">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:468;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:468;361:113">
              Appointments
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:477" data-name="Visits">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:477;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:477;361:113">
              Visits
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:485" data-name="Patients">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:485;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:485;361:113">
              Patients
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:495" data-name="Patient messages">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:495;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:495;361:113">
              Patient messages
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="I513:23617;403:504" data-name="Group · Billing">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="I513:23617;403:505">
              Billing
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:506" data-name="Financial overview">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:506;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:506;361:113">
              Financial overview
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:515" data-name="Invoices">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:515;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:515;361:113">
              Invoices
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:524" data-name="Payments">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:524;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon9} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:524;361:113">
              Payments
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:534" data-name="Installments">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:534;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon10} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:534;361:113">
              Installments
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:543" data-name="Refunds">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:543;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon11} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:543;361:113">
              Refunds
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="I513:23617;403:552" data-name="Group · Administration">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="I513:23617;403:553">
              Administration
            </p>
          </div>
          <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:554" data-name="Clinic profile">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:554;361:124" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon12} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-px not-italic relative text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:554;361:127">
              Clinic profile
            </p>
            <div className="absolute bg-[var(--pri,#0059c8)] h-[24px] left-[-12px] rounded-br-[3px] rounded-tr-[3px] top-[8px] w-[3px]" data-node-id="I513:23617;403:554;361:130" data-name="Indicator" />
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:571" data-name="Branches">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:571;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon13} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:571;361:113">
              Branches
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:580" data-name="Users">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:580;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon14} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:580;361:113">
              Users
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:589" data-name="Staff assignments">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:589;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:589;361:113">
              Staff assignments
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:599" data-name="Roles and permissions">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:599;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon15} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:599;361:113">
              Roles and permissions
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:607" data-name="Doctors">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:607;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:607;361:113">
              Doctors
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:617" data-name="Specialties">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:617;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon17} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:617;361:113">
              Specialties
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:626" data-name="Audit log">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:626;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon18} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:626;361:113">
              Audit log
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="I513:23617;403:634" data-name="Group · Configuration">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="I513:23617;403:635">
              Configuration
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:636" data-name="Doctor schedules">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:636;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon19} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:636;361:113">
              Doctor schedules
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:645" data-name="Visit types">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:645;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:645;361:113">
              Visit types
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:654" data-name="Services and prices">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:654;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon21} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:654;361:113">
              Services and prices
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:663" data-name="Scheduling settings">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:663;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon22} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:663;361:113">
              Scheduling settings
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:671" data-name="Online booking">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:671;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon23} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:671;361:113">
              Online booking
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:680" data-name="Insurance companies">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:680;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:680;361:113">
              Insurance companies
            </p>
          </div>
        </div>
        <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex flex-col gap-[2px] items-start overflow-clip px-[12px] py-[10px] relative shrink-0 w-full" data-node-id="I513:23617;403:689" data-name="Footer">
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:690" data-name="Notifications">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:690;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon25} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:690;361:113">
              Notifications
            </p>
            <div className="bg-[var(--crit,#b42324)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[9px] shrink-0" data-node-id="I513:23617;403:690;361:114" data-name="Count">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="I513:23617;403:690;361:115">
                3
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:699" data-name="My account">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:699;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon14} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:699;361:113">
              My account
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23617;403:708" data-name="Collapse sidebar">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23617;403:708;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon26} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23617;403:708;361:113">
              Collapse sidebar
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="513:23618" data-name="Content">
        <TopBar className="bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[8px] h-[60px] items-center px-[16px] relative shrink-0 w-full" currentPage="Clinic profile" />
        <div className="content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[28px] px-[32px] relative shrink-0 w-full" data-node-id="513:23620" data-name="Page">
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="513:23621" data-name="Hero">
            <div className="absolute h-[72px] left-[-1px] right-[-1027px] top-[-1px]" data-node-id="513:23622" style={{ backgroundImage: "linear-gradient(176.67133805309942deg, rgb(58, 217, 233) 13.139%, rgb(3, 166, 243) 33.577%, rgb(0, 117, 208) 53.285%, rgb(0, 69, 213) 71.533%, rgb(0, 34, 201) 86.131%)" }} data-name="Banner" />
            <div className="content-stretch flex gap-[18px] items-start pb-[22px] pt-[38px] px-[22px] relative shrink-0 w-full" data-node-id="513:23623" data-name="Hero body">
              <div className="bg-[var(--pri-w,#e8f2ff)] border-4 border-[var(--surf,white)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 size-[88px]" data-node-id="513:23624" data-name="Logo">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.25] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="513:23625">
                  AN
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pt-[40px] relative" data-node-id="513:23626" data-name="Text">
                <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="513:23627" data-name="Name">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.25] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="513:23628">
                    Al Noor Medical Group
                  </p>
                  <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Active" />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="513:23630">
                  How your clinic is identified inside Clinic and on the public site.
                </p>
                <div className="content-stretch flex gap-[18px] items-center relative shrink-0" data-node-id="513:23631" data-name="Meta">
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="513:23632" data-name="Meta item">
                    <div className="relative shrink-0 size-[16px]" data-node-id="513:23633" data-name="Icon/tag">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconTag} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="513:23634">
                      al-noor
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="513:23635" data-name="Meta item">
                    <div className="relative shrink-0 size-[16px]" data-node-id="513:23636" data-name="Icon/phone">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="513:23637">
                      +20 2 5550 1100
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="513:23638" data-name="Meta item">
                    <div className="relative shrink-0 size-[16px]" data-node-id="513:23639" data-name="Icon/building">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBuilding} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="513:23640">
                      3 active branches
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex items-center pt-[40px] relative shrink-0" data-node-id="513:23641" data-name="Actions">
                <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="513:23642" data-name="Button · Edit profile">
                  <div className="relative shrink-0 size-[18px]" data-node-id="I513:23642;359:16" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I513:23642;359:18">
                    Edit profile
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-node-id="513:23643" data-name="Split">
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="513:23644" data-name="Main">
              <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="513:23645" data-name="Card · Clinic details">
                <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="513:23646" data-name="Header">
                  <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="513:23647" data-name="Icon tile">
                    <div className="relative shrink-0 size-[16px]" data-node-id="513:23648" data-name="Icon/building">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBuilding1} />
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23649" data-name="Title">
                    <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="513:23650">
                      Clinic details
                    </p>
                    <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23651">
                      Name, slug, phone and logo.
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="513:23652" data-name="Rows">
                  <div className="[word-break:break-word] content-stretch flex gap-[16px] items-center not-italic py-[12px] relative shrink-0 w-full whitespace-nowrap" data-node-id="513:23653" data-name="Setting · Clinic name">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px relative" data-node-id="513:23654" data-name="Text">
                      <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23655">
                        Clinic name
                      </p>
                      <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23656">
                        Shown across the app and on the public site.
                      </p>
                    </div>
                    <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23657">
                      Al Noor Medical Group
                    </p>
                  </div>
                  <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[16px] items-center py-[12px] relative shrink-0 w-full" data-node-id="513:23658" data-name="Setting · Slug">
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23659" data-name="Text">
                      <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23660">
                        Slug
                      </p>
                      <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23661">
                        Short unique name used in links.
                      </p>
                    </div>
                    <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex items-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-node-id="513:23662" data-name="Code">
                      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="513:23663">
                        al-noor
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[16px] items-center not-italic py-[12px] relative shrink-0 w-full whitespace-nowrap" data-node-id="513:23664" data-name="Setting · Phone">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px relative" data-node-id="513:23665" data-name="Text">
                      <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23666">
                        Phone
                      </p>
                      <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23667">
                        Main contact number.
                      </p>
                    </div>
                    <p className="font-['Inter:Regular'] font-normal leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23668">
                      +20 2 5550 1100
                    </p>
                  </div>
                  <div className="[word-break:break-word] border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[16px] items-center not-italic py-[12px] relative shrink-0 w-full whitespace-nowrap" data-node-id="513:23669" data-name="Setting · Logo">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px relative" data-node-id="513:23670" data-name="Text">
                      <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23671">
                        Logo
                      </p>
                      <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23672">
                        Shown in the sidebar and on documents.
                      </p>
                    </div>
                    <p className="font-['Inter:Regular'] font-normal leading-[1.45] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="513:23673">
                      Not set
                    </p>
                  </div>
                  <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[16px] items-center py-[12px] relative shrink-0 w-full" data-node-id="513:23674" data-name="Setting · Status">
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23675" data-name="Text">
                      <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23676">
                        Status
                      </p>
                      <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23677">
                        Shown here, not edited here.
                      </p>
                    </div>
                    <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Active" />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[440px]" data-node-id="513:23679" data-name="Side">
              <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="513:23680" data-name="Card · Good to know">
                <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="513:23681" data-name="Header">
                  <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="513:23682" data-name="Icon tile">
                    <div className="relative shrink-0 size-[16px]" data-node-id="513:23683" data-name="Icon/info">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconInfo} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="513:23684" data-name="Title">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="513:23685">
                      Good to know
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="513:23686">{`Changing the profile doesn't change historical medical or financial records. Invoices keep the values they were issued with.`}</p>
              </div>
              <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="513:23687" data-name="Card · Change history">
                <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="513:23688" data-name="Header">
                  <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="513:23689" data-name="Icon tile">
                    <div className="relative shrink-0 size-[16px]" data-node-id="513:23690" data-name="Icon/list">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconList} />
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23691" data-name="Title">
                    <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="513:23692">
                      Change history
                    </p>
                    <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23693">
                      Every change to the clinic profile, from the audit log.
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="513:23694" data-name="Changes">
                  <div className="content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="513:23695" data-name="Change">
                    <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="RA" />
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23697" data-name="Text">
                      <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23698">
                        Clinic profile updated: phone
                      </p>
                      <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23699">
                        Rana Adel · Dec 10, 2026, 14:20
                      </p>
                    </div>
                  </div>
                  <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="513:23700" data-name="Change">
                    <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="RA" />
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23702" data-name="Text">
                      <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23703">
                        Clinic profile updated: name, slug
                      </p>
                      <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23704">
                        Rana Adel · Jan 8, 2025, 11:02
                      </p>
                    </div>
                  </div>
                  <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="513:23705" data-name="Change">
                    <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="SY" />
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23707" data-name="Text">
                      <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23708">
                        Clinic Al Noor Medical Group created
                      </p>
                      <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23709">
                        System · Jan 8, 2025, 10:55
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bg-[var(--scrim,#0f16236b)] h-[1080px] left-0 top-0 w-[1440px]" data-node-id="513:23710" data-name="Scrim" />
      <div className="absolute bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start left-[420px] overflow-clip rounded-[12px] shadow-[0px_16px_40px_0px_#0f17292e] top-[304px] w-[600px]" data-node-id="513:23605" data-name="Dialog · Edit clinic profile">
        <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[12px] items-center pb-[14px] pl-[22px] pr-[16px] pt-[18px] relative shrink-0 w-full" data-node-id="513:23606" data-name="Header">
          <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="513:23607" data-name="Title">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="513:23608">
              Edit clinic profile
            </p>
          </div>
          <div className="content-stretch flex items-center justify-center relative rounded-[var(--r-md,10px)] shrink-0 size-[40px]" data-node-id="513:23609" data-name="Icon button · x">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23609;360:39" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon27} />
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[16px] items-start px-[22px] py-[20px] relative shrink-0 w-full" data-node-id="513:23614" data-name="Body">
          <Alert className="bg-[var(--crit-w,#fde8e8)] border border-[var(--crit,#b42324)] border-solid content-stretch flex gap-[12px] items-start px-[14px] py-[12px] relative rounded-[var(--r-md,10px)] shrink-0 w-full" description="2 fields need your attention before saving." title="Check the highlighted fields." />
          <div className="content-start flex flex-wrap gap-[16px] items-start relative shrink-0 w-full" data-node-id="513:23589" data-name="Fields">
            <Input className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[268px]" label="Clinic name" showIcon={false} value="Al Noor Medical Group" />
            <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[268px]" data-node-id="513:23559" data-name="Input · Slug">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I513:23559;361:63">
                Slug
              </p>
              <div className="bg-[var(--surf,white)] border-[1.5px] border-[var(--crit,#b42324)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I513:23559;361:64" data-name="Field">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I513:23559;361:68">
                  Al Noor
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--crit,#b42324)] text-[length:var(--fs-xs,12px)] w-[min-content]" data-node-id="I513:23559;361:69">
                Use 3 to 60 lowercase letters, numbers and single hyphens, like al-noor.
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[268px]" data-node-id="513:23570" data-name="Input · Phone">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I513:23570;361:63">
                Phone
              </p>
              <div className="bg-[var(--surf,white)] border-[1.5px] border-[var(--crit,#b42324)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[44px] items-center overflow-clip px-[var(--sp3,12px)] relative rounded-[var(--r-md,10px)] shrink-0 w-full" data-node-id="I513:23570;361:64" data-name="Field">
                <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.5] min-w-px not-italic relative text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-lg,16px)]" data-node-id="I513:23570;361:68">
                  +20 2 55
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--crit,#b42324)] text-[length:var(--fs-xs,12px)] w-[min-content]" data-node-id="I513:23570;361:69">
                Enter a valid phone number.
              </p>
            </div>
            <div className="content-stretch flex flex-col gap-[6px] items-start relative shrink-0 w-[268px]" data-node-id="513:23581" data-name="Logo">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="513:23582">
                Logo
              </p>
              <div className="bg-[var(--surf2,#f0f2f5)] border border-[var(--line2,#d2d7de)] border-dashed content-stretch flex gap-[10px] items-center px-[16px] py-[14px] relative rounded-[10px] shrink-0 w-full" data-node-id="513:23583" data-name="Drop zone">
                <div className="relative shrink-0 size-[18px]" data-node-id="513:23584" data-name="Icon/upload">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUpload} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="513:23586">
                  Choose a file
                </p>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="513:23587">
                  or drop it here
                </p>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="513:23588">
                PNG, JPG, SVG or WebP, under 400 KB.
              </p>
            </div>
          </div>
        </div>
        <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[8px] items-center justify-end px-[22px] py-[14px] relative shrink-0 w-full" data-node-id="513:23615" data-name="Footer">
          <Button className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" label="Cancel" showIcon={false} variant="Secondary" />
          <Button className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" label="Save changes" showIcon={false} />
        </div>
      </div>
    </div>
  );
}