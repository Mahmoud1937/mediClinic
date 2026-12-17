const assetPathPrefix = "../../../src/assets/clinic-profile";
const imgDot = `${assetPathPrefix}/96232c348fbbcb6a.svg`;
const imgIconChev = `${assetPathPrefix}/c3df725bc9a003ca.svg`;
const imgIconSearch = `${assetPathPrefix}/919cf52fb517e9ce.svg`;
const imgIconPin = `${assetPathPrefix}/81dcc6b75666b1ba.svg`;
const imgIconDown = `${assetPathPrefix}/3c359610ed6c573c.svg`;
const imgIcon = `${assetPathPrefix}/0f1c2f4d29b2c6ab.svg`;
const imgIconBell = `${assetPathPrefix}/6e69252c196c7a79.svg`;
const imgMark = `${assetPathPrefix}/dd0a652310ba9495.svg`;
const imgIcon1 = `${assetPathPrefix}/171aa5d42c99d314.svg`;
const imgIcon2 = `${assetPathPrefix}/a3d17f1bcf6b8f3b.svg`;
const imgIcon3 = `${assetPathPrefix}/0bd4aeb46464ca3a.svg`;
const imgIcon4 = `${assetPathPrefix}/09ad250137d884b5.svg`;
const imgIcon5 = `${assetPathPrefix}/ddb9fd0eed801cdf.svg`;
const imgIcon6 = `${assetPathPrefix}/93ce80ca204fda02.svg`;
const imgIcon7 = `${assetPathPrefix}/7ebbaa4030f6e2d6.svg`;
const imgIcon8 = `${assetPathPrefix}/20f4f145244c489d.svg`;
const imgIcon9 = `${assetPathPrefix}/e61604e29e258c4e.svg`;
const imgIcon10 = `${assetPathPrefix}/29db7af2043768a8.svg`;
const imgIcon11 = `${assetPathPrefix}/6e995406281f4396.svg`;
const imgIcon12 = `${assetPathPrefix}/21def856093d1d2f.svg`;
const imgIcon13 = `${assetPathPrefix}/bfd0622e621a5f96.svg`;
const imgIcon14 = `${assetPathPrefix}/5e5ef77b29402417.svg`;
const imgIcon15 = `${assetPathPrefix}/b88d4b9d0075f318.svg`;
const imgIcon16 = `${assetPathPrefix}/b9bb5c24563e7de3.svg`;
const imgIcon17 = `${assetPathPrefix}/beb338ee0524751b.svg`;
const imgIcon18 = `${assetPathPrefix}/9d223e5416121101.svg`;
const imgIcon19 = `${assetPathPrefix}/5b26f034ba9b5e6c.svg`;
const imgIcon20 = `${assetPathPrefix}/8789a9e4d473423c.svg`;
const imgIcon21 = `${assetPathPrefix}/73a1d47447cb0e98.svg`;
const imgIcon22 = `${assetPathPrefix}/bdc07f71a5625fb1.svg`;
const imgIcon23 = `${assetPathPrefix}/4b345c5f020c9081.svg`;
const imgIcon24 = `${assetPathPrefix}/dbe28bd0f03187ad.svg`;
const imgIcon25 = `${assetPathPrefix}/845c4e83cf9dd1b8.svg`;
const imgIconTag = `${assetPathPrefix}/d6c1de1b3ce41eb8.svg`;
const imgIconPhone = `${assetPathPrefix}/5d5e9a0848512568.svg`;
const imgIconBuilding = `${assetPathPrefix}/d6b37c3bc0a629b4.svg`;
const imgLeadingIcon = `${assetPathPrefix}/bfe1d48d6d402a11.svg`;
const imgIconBuilding1 = `${assetPathPrefix}/7cc44bbf9c8722d6.svg`;
const imgIconInfo = `${assetPathPrefix}/5ea57412de793c04.svg`;
const imgIconList = `${assetPathPrefix}/8652b9f0c10eea50.svg`;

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
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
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

export default function ClinicProfile() {
  return (
    <div className="bg-[var(--bg,#f4f5f7)] content-stretch flex items-start relative size-full" data-node-id="513:23028" data-name="Clinic profile">
      <div className="bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-r border-solid content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[248px]" data-node-id="513:23029" data-name="Sidebar">
        <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex h-[60px] items-center overflow-clip px-[14px] relative shrink-0 w-full" data-node-id="I513:23029;403:437" data-name="Header">
          <Logo className="content-stretch flex gap-[4.571px] h-[38px] items-center relative shrink-0 w-[133px]" />
        </div>
        <div className="content-stretch flex items-start justify-center overflow-clip pb-[4px] pt-[12px] px-[12px] relative shrink-0 w-full" data-node-id="I513:23029;403:448" data-name="Clinic">
          <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex flex-[1_0_0] gap-[10px] items-center min-w-px overflow-clip p-[10px] relative rounded-[var(--r-md,10px)]" data-node-id="I513:23029;403:449" data-name="Clinic card">
            <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" initials="AN" size="Medium" />
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-px items-start min-w-px not-italic overflow-clip relative whitespace-nowrap" data-node-id="I513:23029;403:452" data-name="Text">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:453">
                Al Noor Medical Group
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="I513:23029;403:454">
                Clinic Admin
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-h-px overflow-x-clip overflow-y-auto pb-[12px] pt-[8px] px-[12px] relative w-full" data-node-id="I513:23029;403:455" data-name="Nav">
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:456" data-name="Dashboard">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:456;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:456;361:113">
              Dashboard
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="I513:23029;403:466" data-name="Group · Front desk">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="I513:23029;403:467">
              Front desk
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:468" data-name="Appointments">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:468;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:468;361:113">
              Appointments
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:477" data-name="Visits">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:477;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon3} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:477;361:113">
              Visits
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:485" data-name="Patients">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:485;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:485;361:113">
              Patients
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:495" data-name="Patient messages">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:495;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon5} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:495;361:113">
              Patient messages
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="I513:23029;403:504" data-name="Group · Billing">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="I513:23029;403:505">
              Billing
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:506" data-name="Financial overview">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:506;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon6} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:506;361:113">
              Financial overview
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:515" data-name="Invoices">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:515;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon7} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:515;361:113">
              Invoices
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:524" data-name="Payments">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:524;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon8} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:524;361:113">
              Payments
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:534" data-name="Installments">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:534;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon9} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:534;361:113">
              Installments
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:543" data-name="Refunds">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:543;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon10} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:543;361:113">
              Refunds
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="I513:23029;403:552" data-name="Group · Administration">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="I513:23029;403:553">
              Administration
            </p>
          </div>
          <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:554" data-name="Clinic profile">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:554;361:124" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon11} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-px not-italic relative text-[color:var(--pri,#0059c8)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:554;361:127">
              Clinic profile
            </p>
            <div className="absolute bg-[var(--pri,#0059c8)] h-[24px] left-[-12px] rounded-br-[3px] rounded-tr-[3px] top-[8px] w-[3px]" data-node-id="I513:23029;403:554;361:130" data-name="Indicator" />
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:571" data-name="Branches">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:571;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon12} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:571;361:113">
              Branches
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:580" data-name="Users">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:580;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon13} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:580;361:113">
              Users
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:589" data-name="Staff assignments">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:589;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon4} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:589;361:113">
              Staff assignments
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:599" data-name="Roles and permissions">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:599;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon14} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:599;361:113">
              Roles and permissions
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:607" data-name="Doctors">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:607;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon15} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:607;361:113">
              Doctors
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:617" data-name="Specialties">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:617;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon16} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:617;361:113">
              Specialties
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:626" data-name="Audit log">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:626;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon17} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:626;361:113">
              Audit log
            </p>
          </div>
          <div className="content-stretch flex items-start overflow-clip pb-[6px] pt-[14px] px-[10px] relative shrink-0 w-full" data-node-id="I513:23029;403:634" data-name="Group · Configuration">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-xs,12px)] tracking-[0.72px] uppercase whitespace-nowrap" data-node-id="I513:23029;403:635">
              Configuration
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:636" data-name="Doctor schedules">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:636;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon18} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:636;361:113">
              Doctor schedules
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:645" data-name="Visit types">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:645;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon19} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:645;361:113">
              Visit types
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:654" data-name="Services and prices">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:654;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon20} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:654;361:113">
              Services and prices
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:663" data-name="Scheduling settings">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:663;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon21} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:663;361:113">
              Scheduling settings
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:671" data-name="Online booking">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:671;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon22} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:671;361:113">
              Online booking
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:680" data-name="Insurance companies">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:680;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon23} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:680;361:113">
              Insurance companies
            </p>
          </div>
        </div>
        <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex flex-col gap-[2px] items-start overflow-clip px-[12px] py-[10px] relative shrink-0 w-full" data-node-id="I513:23029;403:689" data-name="Footer">
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:690" data-name="Notifications">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:690;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon24} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:690;361:113">
              Notifications
            </p>
            <div className="bg-[var(--crit,#b42324)] content-stretch flex items-start overflow-clip px-[7px] py-px relative rounded-[9px] shrink-0" data-node-id="I513:23029;403:690;361:114" data-name="Count">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.4] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-xs,12px)] whitespace-nowrap" data-node-id="I513:23029;403:690;361:115">
                3
              </p>
            </div>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:699" data-name="My account">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:699;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon13} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:699;361:113">
              My account
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] h-[40px] items-center px-[10px] relative rounded-[9px] shrink-0 w-[224px]" data-node-id="I513:23029;403:708" data-name="Collapse sidebar">
            <div className="relative shrink-0 size-[18px]" data-node-id="I513:23029;403:708;361:110" data-name="Icon">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon25} />
            </div>
            <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.45] min-w-px not-italic relative text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)]" data-node-id="I513:23029;403:708;361:113">
              Collapse sidebar
            </p>
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="513:23244" data-name="Content">
        <TopBar className="bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[8px] h-[60px] items-center px-[16px] relative shrink-0 w-full" currentPage="Clinic profile" />
        <div className="content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[28px] px-[32px] relative shrink-0 w-full" data-node-id="513:23280" data-name="Page">
          <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="513:23290" data-name="Hero">
            <div className="absolute h-[72px] left-[-1px] right-[-1027px] top-[-1px]" data-node-id="513:23291" style={{ backgroundImage: "linear-gradient(176.67133805309942deg, rgb(58, 217, 233) 13.139%, rgb(3, 166, 243) 33.577%, rgb(0, 117, 208) 53.285%, rgb(0, 69, 213) 71.533%, rgb(0, 34, 201) 86.131%)" }} data-name="Banner" />
            <div className="content-stretch flex gap-[18px] items-start pb-[22px] pt-[38px] px-[22px] relative shrink-0 w-full" data-node-id="513:23292" data-name="Hero body">
              <div className="bg-[var(--pri-w,#e8f2ff)] border-4 border-[var(--surf,white)] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[20px] shrink-0 size-[88px]" data-node-id="513:23293" data-name="Logo">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.25] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="513:23294">
                  AN
                </p>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pt-[40px] relative" data-node-id="513:23295" data-name="Text">
                <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="513:23296" data-name="Name">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.25] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="513:23297">
                    Al Noor Medical Group
                  </p>
                  <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Active" />
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="513:23298">
                  How your clinic is identified inside Clinic and on the public site.
                </p>
                <div className="content-stretch flex gap-[18px] items-center relative shrink-0" data-node-id="513:23299" data-name="Meta">
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="513:23300" data-name="Meta item">
                    <div className="relative shrink-0 size-[16px]" data-node-id="513:23301" data-name="Icon/tag">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconTag} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="513:23304">
                      al-noor
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="513:23305" data-name="Meta item">
                    <div className="relative shrink-0 size-[16px]" data-node-id="513:23306" data-name="Icon/phone">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconPhone} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="513:23308">
                      +20 2 5550 1100
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="513:23309" data-name="Meta item">
                    <div className="relative shrink-0 size-[16px]" data-node-id="513:23310" data-name="Icon/building">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBuilding} />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="513:23313">
                      3 active branches
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex items-center pt-[40px] relative shrink-0" data-node-id="513:23314" data-name="Actions">
                <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="513:23284" data-name="Button · Edit profile">
                  <div className="relative shrink-0 size-[18px]" data-node-id="I513:23284;359:16" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I513:23284;359:18">
                    Edit profile
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-node-id="513:23389" data-name="Split">
            <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="513:23390" data-name="Main">
              <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="513:23344" data-name="Card · Clinic details">
                <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="513:23345" data-name="Header">
                  <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="513:23346" data-name="Icon tile">
                    <div className="relative shrink-0 size-[16px]" data-node-id="513:23347" data-name="Icon/building">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBuilding1} />
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23350" data-name="Title">
                    <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="513:23351">
                      Clinic details
                    </p>
                    <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23352">
                      Name, slug, phone and logo.
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="513:23315" data-name="Rows">
                  <div className="[word-break:break-word] content-stretch flex gap-[16px] items-center not-italic py-[12px] relative shrink-0 w-full whitespace-nowrap" data-node-id="513:23324" data-name="Setting · Clinic name">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px relative" data-node-id="513:23325" data-name="Text">
                      <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23326">
                        Clinic name
                      </p>
                      <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23327">
                        Shown across the app and on the public site.
                      </p>
                    </div>
                    <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23316">
                      Al Noor Medical Group
                    </p>
                  </div>
                  <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[16px] items-center py-[12px] relative shrink-0 w-full" data-node-id="513:23328" data-name="Setting · Slug">
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23329" data-name="Text">
                      <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23330">
                        Slug
                      </p>
                      <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23331">
                        Short unique name used in links.
                      </p>
                    </div>
                    <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex items-center px-[8px] py-[2px] relative rounded-[6px] shrink-0" data-node-id="513:23317" data-name="Code">
                      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="513:23318">
                        al-noor
                      </p>
                    </div>
                  </div>
                  <div className="[word-break:break-word] border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[16px] items-center not-italic py-[12px] relative shrink-0 w-full whitespace-nowrap" data-node-id="513:23332" data-name="Setting · Phone">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px relative" data-node-id="513:23333" data-name="Text">
                      <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23334">
                        Phone
                      </p>
                      <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23335">
                        Main contact number.
                      </p>
                    </div>
                    <p className="font-['Inter:Regular'] font-normal leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23319">
                      +20 2 5550 1100
                    </p>
                  </div>
                  <div className="[word-break:break-word] border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[16px] items-center not-italic py-[12px] relative shrink-0 w-full whitespace-nowrap" data-node-id="513:23336" data-name="Setting · Logo">
                    <div className="content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px relative" data-node-id="513:23337" data-name="Text">
                      <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23338">
                        Logo
                      </p>
                      <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23339">
                        Shown in the sidebar and on documents.
                      </p>
                    </div>
                    <p className="font-['Inter:Regular'] font-normal leading-[1.45] relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)]" data-node-id="513:23320">
                      Not set
                    </p>
                  </div>
                  <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[16px] items-center py-[12px] relative shrink-0 w-full" data-node-id="513:23340" data-name="Setting · Status">
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23341" data-name="Text">
                      <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23342">
                        Status
                      </p>
                      <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23343">
                        Shown here, not edited here.
                      </p>
                    </div>
                    <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Active" />
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[440px]" data-node-id="513:23391" data-name="Side">
              <div className="bg-[var(--pri,#0059c8)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="513:23354" data-name="Card · Good to know">
                <div className="content-stretch flex gap-[12px] h-[34px] items-center relative shrink-0 w-full" data-node-id="513:23355" data-name="Header">
                  <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="513:23356" data-name="Icon tile">
                    <div className="relative shrink-0 size-[16px]" data-node-id="513:23357" data-name="Icon/info">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconInfo} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="513:23360" data-name="Title">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[length:var(--fs-lg,16px)] text-white whitespace-nowrap" data-node-id="513:23361">
                      Good to know
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[length:var(--fs-sm,13px)] text-white w-full" data-node-id="513:23353">{`Changing the profile doesn't change historical medical or financial records. Invoices keep the values they were issued with.`}</p>
              </div>
              <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="513:23381" data-name="Card · Change history">
                <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="513:23382" data-name="Header">
                  <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="513:23383" data-name="Icon tile">
                    <div className="relative shrink-0 size-[16px]" data-node-id="513:23384" data-name="Icon/list">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconList} />
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23386" data-name="Title">
                    <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="513:23387">
                      Change history
                    </p>
                    <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23388">
                      Every change to the clinic profile, from the audit log.
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="513:23362" data-name="Changes">
                  <div className="content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="513:23363" data-name="Change">
                    <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="RA" />
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23366" data-name="Text">
                      <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23367">
                        Clinic profile updated: phone
                      </p>
                      <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23368">
                        Rana Adel · Dec 10, 2026, 14:20
                      </p>
                    </div>
                  </div>
                  <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="513:23369" data-name="Change">
                    <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="RA" />
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23372" data-name="Text">
                      <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23373">
                        Clinic profile updated: name, slug
                      </p>
                      <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23374">
                        Rana Adel · Jan 8, 2025, 11:02
                      </p>
                    </div>
                  </div>
                  <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="513:23375" data-name="Change">
                    <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="SY" />
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="513:23378" data-name="Text">
                      <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="513:23379">
                        Clinic Al Noor Medical Group created
                      </p>
                      <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="513:23380">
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
    </div>
  );
}