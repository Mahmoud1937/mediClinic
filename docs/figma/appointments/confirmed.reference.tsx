const assetPathPrefix = "../../../src/assets/appointments";
const imgDot = `${assetPathPrefix}/39fd61589d590f79.svg`;
const imgDot1 = `${assetPathPrefix}/96232c348fbbcb6a.svg`;
const imgIconChev = `${assetPathPrefix}/c3df725bc9a003ca.svg`;
const imgIconSearch = `${assetPathPrefix}/919cf52fb517e9ce.svg`;
const imgIconPin = `${assetPathPrefix}/81dcc6b75666b1ba.svg`;
const imgIconDown = `${assetPathPrefix}/3c359610ed6c573c.svg`;
const imgIcon = `${assetPathPrefix}/0f1c2f4d29b2c6ab.svg`;
const imgIconBell = `${assetPathPrefix}/6e69252c196c7a79.svg`;
const imgIconCal = `${assetPathPrefix}/d6e0befc913ad5f4.svg`;
const imgIconClock = `${assetPathPrefix}/b7d91d18db0ace4a.svg`;
const imgIconSteth = `${assetPathPrefix}/c1e2a5b3a422a510.svg`;
const imgIconBuilding = `${assetPathPrefix}/d6b37c3bc0a629b4.svg`;
const imgIconWallet = `${assetPathPrefix}/ea31a99fe2c620ac.svg`;
const imgLeadingIcon = `${assetPathPrefix}/b44d1fd5402ee24d.svg`;
const imgLeadingIcon1 = `${assetPathPrefix}/6fee964819738b5e.svg`;
const imgLeadingIcon2 = `${assetPathPrefix}/e198b458d52a4b47.svg`;
const imgLeadingIcon3 = `${assetPathPrefix}/f98e9d90838caf0e.svg`;
const imgIconAlert = `${assetPathPrefix}/22384579f3a963d2.svg`;
const imgIconCal1 = `${assetPathPrefix}/a28530c3a8287310.svg`;
const imgIconMail = `${assetPathPrefix}/b21d043ef784f89d.svg`;
const imgLeadingIcon4 = `${assetPathPrefix}/d2f6357e204c700d.svg`;
const imgIconCheck = `${assetPathPrefix}/deb76c4bc8ebf348.svg`;
const imgIconBell1 = `${assetPathPrefix}/83c985d8a8b17ce5.svg`;
const imgIconMail1 = `${assetPathPrefix}/49f5a72bbb22e038.svg`;
const imgIconActivity = `${assetPathPrefix}/52dc98d64e849821.svg`;
const imgIconClock1 = `${assetPathPrefix}/d17fd702e919bd94.svg`;
const imgDotWrap = `${assetPathPrefix}/2cc399ac338fee5d.svg`;
const imgIconArrow = `${assetPathPrefix}/ac531d6a024e325e.svg`;
const imgIconUsers = `${assetPathPrefix}/9c32a85274321b45.svg`;
const imgIconArrow1 = `${assetPathPrefix}/11c121c64eae7f20.svg`;
const imgIconList = `${assetPathPrefix}/8652b9f0c10eea50.svg`;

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

type BadgeProps = {
  className?: string;
  label?: string;
  showDot?: boolean;
  tone?: "Neutral" | "Good";
};

function Badge({ className, label = "Status", showDot = true, tone = "Neutral" }: BadgeProps) {
  const isGood = tone === "Good";
  const isNeutral = tone === "Neutral";
  return (
    <div className={className || `content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] ${isGood ? "bg-[var(--good-w,#e6f5e9)]" : "bg-[var(--neu-w,#eef0f3)]"}`} id={isGood ? "node-360_58" : "node-360_52"}>
      {isNeutral && showDot && (
        <div className="relative shrink-0 size-[6px]" data-node-id="360:53" data-name="Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot} />
        </div>
      )}
      {isNeutral && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:54">
          {label}
        </p>
      )}
      {isGood && showDot && (
        <div className="relative shrink-0 size-[6px]" data-node-id="360:59" data-name="Dot">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDot1} />
        </div>
      )}
      {isGood && (
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--good,#0b7a26)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="360:60">
          {label}
        </p>
      )}
    </div>
  );
}

type TopBarProps = {
  className?: string;
  branch?: string;
  currentPage?: string;
  showBranch?: boolean;
};

function TopBar({ className, branch = "All branches", currentPage = "Dashboard", showBranch = true }: TopBarProps) {
  return (
    <div className={className || "bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[8px] h-[60px] items-center px-[16px] relative w-[1192px]"} data-node-id="427:3153" data-name="Top Bar">
      <div className="content-stretch flex flex-[1_0_0] gap-[6px] items-center min-w-px overflow-clip relative" data-node-id="427:3154" data-name="Breadcrumbs">
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="427:3155">
          Al Noor Medical Group
        </p>
        <div className="relative shrink-0 size-[14px]" data-node-id="427:3156" data-name="Icon/chev">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconChev} />
        </div>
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

export default function Content() {
  return (
    <div className="content-stretch flex flex-col items-start relative size-full" data-node-id="464:6429" data-name="Content">
      <TopBar className="bg-[var(--surf,white)] border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[8px] h-[60px] items-center px-[16px] relative shrink-0 w-full" currentPage="Appointments  ›  Nour Ibrahim" />
      <div className="content-stretch flex flex-col gap-[20px] items-start pb-[40px] pt-[28px] px-[32px] relative shrink-0 w-full" data-node-id="464:6465" data-name="Page">
        <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[12px] shrink-0 w-full" data-node-id="464:6476" data-name="Hero">
          <div className="absolute h-[72px] left-[-1px] right-[-1px] top-[-1px]" data-node-id="464:6477" style={{ backgroundImage: "linear-gradient(174.7977620714357deg, rgb(58, 217, 233) 13.139%, rgb(3, 166, 243) 33.577%, rgb(0, 117, 208) 53.285%, rgb(0, 69, 213) 71.533%, rgb(0, 34, 201) 86.131%)" }} data-name="Banner" />
          <div className="content-stretch flex gap-[18px] items-start pb-[20px] pt-[38px] px-[22px] relative shrink-0 w-full" data-node-id="464:6478" data-name="Hero body">
            <div className="bg-[var(--pri-w,#e8f2ff)] border-4 border-[var(--surf,white)] border-solid content-stretch flex items-center justify-center relative rounded-[28px] shrink-0 size-[88px]" data-node-id="464:6479" data-name="Avatar">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.25] not-italic relative shrink-0 text-[color:var(--pri,#0059c8)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="I464:6479;360:77">
                NI
              </p>
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start min-w-px pt-[40px] relative" data-node-id="464:6481" data-name="Text">
              <div className="content-stretch flex gap-[10px] items-center relative shrink-0" data-node-id="464:6482" data-name="Name">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.25] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-xl,20px)] tracking-[-0.2px] whitespace-nowrap" data-node-id="464:6483">
                  Nour Ibrahim
                </p>
                <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Confirmed" tone="Good" />
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6484">
                MRN-010281 · 29 y · Female · Examination
              </p>
              <div className="content-center flex flex-wrap gap-[18px] items-center relative shrink-0 w-full" data-node-id="464:6485" data-name="Meta">
                <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:6486" data-name="Meta item">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6487" data-name="Icon/cal">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6490">
                    Tue, Dec 15, 11:00 – 11:20
                  </p>
                </div>
                <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:6491" data-name="Meta item">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6492" data-name="Icon/clock">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6495">
                    20 min
                  </p>
                </div>
                <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:6496" data-name="Meta item">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6497" data-name="Icon/steth">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconSteth} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6501">
                    Dr. Sara Fawzy
                  </p>
                </div>
                <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:6502" data-name="Meta item">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6503" data-name="Icon/building">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBuilding} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6506">
                    Downtown
                  </p>
                </div>
                <div className="content-stretch flex gap-[6px] items-center relative shrink-0" data-node-id="464:6507" data-name="Meta item">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6508" data-name="Icon/wallet">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconWallet} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6512">
                    Self-pay
                  </p>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[8px] items-center pt-[40px] relative shrink-0" data-node-id="464:6513" data-name="Actions">
              <div className="bg-[var(--pri,#0059c8)] border border-[var(--pri,#0059c8)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="464:6197" data-name="Button · Check in">
                <div className="relative shrink-0 size-[18px]" data-node-id="I464:6197;359:16" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--pri-ink,white)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I464:6197;359:18">
                  Check in
                </p>
              </div>
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="464:6203" data-name="Button · Reschedule">
                <div className="relative shrink-0 size-[18px]" data-node-id="I464:6203;359:52" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon1} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I464:6203;359:54">
                  Reschedule
                </p>
              </div>
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="464:6208" data-name="Button · Cancel">
                <div className="relative shrink-0 size-[18px]" data-node-id="I464:6208;359:52" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon2} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I464:6208;359:54">
                  Cancel
                </p>
              </div>
              <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[40px] items-center justify-center px-[var(--sp4,16px)] relative rounded-[var(--r-md,10px)] shrink-0" data-node-id="464:6213" data-name="Button · Mark no-show">
                <div className="relative shrink-0 size-[18px]" data-node-id="I464:6213;359:52" data-name="Leading icon">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon3} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="I464:6213;359:54">
                  Mark no-show
                </p>
              </div>
            </div>
          </div>
          <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[8px] items-center px-[22px] py-[12px] relative shrink-0 w-full" data-node-id="464:6514" data-name="Hero foot">
            <div className="bg-[var(--crit-w,#fde8e8)] content-stretch flex gap-[6px] items-center px-[10px] py-[4px] relative rounded-[99px] shrink-0" data-node-id="464:6469" data-name="Chip · Allergy: Penicillin">
              <div className="relative shrink-0 size-[14px]" data-node-id="464:6470" data-name="Icon/alert">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconAlert} />
              </div>
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--crit,#b42324)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6473">
                Allergy: Penicillin
              </p>
            </div>
            <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex items-center px-[10px] py-[4px] relative rounded-[99px] shrink-0" data-node-id="464:6474" data-name="Chip · Diabetes type 2">
              <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6475">
                Diabetes type 2
              </p>
            </div>
          </div>
        </div>
        <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-node-id="464:6515" data-name="Split">
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[20px] items-start min-w-px relative" data-node-id="464:6516" data-name="Main">
            <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:6549" data-name="Card · Appointment details">
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:6550" data-name="Header">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:6551" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6552" data-name="Icon/cal">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal1} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:6555" data-name="Title">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:6556">
                    Appointment details
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:6557">
                    What was booked, for whom and how.
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] content-center flex flex-wrap font-['Inter:Regular'] font-normal gap-[16px_20px] items-center not-italic relative shrink-0 w-full" data-node-id="464:6518" data-name="Key values">
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:6519" data-name="Doctor">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6520">
                    Doctor
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6521">
                    Dr. Sara Fawzy
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:6522" data-name="Branch">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6523">
                    Branch
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6524">
                    Downtown
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:6525" data-name="Scheduled">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6526">
                    Scheduled
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6527">
                    Tue, Dec 15, 11:00 – 11:20
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:6528" data-name="Duration">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6529">
                    Duration
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6530">
                    20 min
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:6531" data-name="Visit type">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6532">
                    Visit type
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6533">
                    Examination
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:6534" data-name="Requested service">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6535">
                    Requested service
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6536">
                    Not provided
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:6537" data-name="Booking source">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6538">
                    Booking source
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6539">
                    Reception
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:6540" data-name="Payer">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6541">
                    Payer
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6542">
                    Self-pay
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[206px]" data-node-id="464:6543" data-name="Created">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6544">
                    Created
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6545">
                    Dec 12, 2026, 14:02
                  </p>
                </div>
                <div className="content-stretch flex flex-col gap-[3px] items-start relative shrink-0 w-[660px]" data-node-id="464:6546" data-name="Notes">
                  <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6547">
                    Notes
                  </p>
                  <p className="leading-[1.45] min-w-full relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6548">
                    Prefers morning slots.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:6591" data-name="Card · Messages to the patient">
              <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="464:6592" data-name="Header">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:6593" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6594" data-name="Icon/mail">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconMail} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:6597" data-name="Title">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:6598">
                    Messages to the patient
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:6599">
                    Confirmations, reminders and changes sent for this appointment.
                  </p>
                </div>
                <div className="bg-[var(--surf,white)] border border-[var(--line2,#d2d7de)] border-solid content-stretch flex gap-[var(--sp2,8px)] h-[32px] items-center justify-center px-[var(--sp3,12px)] relative rounded-[8px] shrink-0" data-node-id="496:12872" data-name="Button · Send message">
                  <div className="relative shrink-0 size-[16px]" data-node-id="I496:12872;359:40" data-name="Leading icon">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgLeadingIcon4} />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="I496:12872;359:42">
                    Send message
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-full" data-node-id="464:6558" data-name="Messages">
                <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[12px] items-start pb-[14px] relative shrink-0 w-full" data-node-id="464:6559" data-name="Message · Booking confirmed">
                  <div className="bg-[var(--good-w,#e6f5e9)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" data-node-id="464:6560" data-name="Icon">
                    <div className="relative shrink-0 size-[16px]" data-node-id="464:6561" data-name="Icon/check">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCheck} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="464:6563" data-name="Body">
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="464:6564" data-name="Head">
                      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6565">
                        Booking confirmed
                      </p>
                      <Badge className="bg-[var(--neu-w,#eef0f3)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="SMS" showDot={false} />
                      <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Sent" showDot={false} tone="Good" />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6572">
                      Hi Nour, your appointment with Dr. Sara Fawzy is confirmed for Tue, Dec 15 at 11:00, Downtown branch.
                    </p>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="464:6573">
                      To +20 128 774 0093 · Sent Dec 12, 14:02
                    </p>
                  </div>
                </div>
                <div className="border-[var(--line,#e3e6eb)] border-b border-solid content-stretch flex gap-[12px] items-start pb-[14px] relative shrink-0 w-full" data-node-id="464:6574" data-name="Message · Reminder">
                  <div className="bg-[var(--good-w,#e6f5e9)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" data-node-id="464:6575" data-name="Icon">
                    <div className="relative shrink-0 size-[16px]" data-node-id="464:6576" data-name="Icon/bell">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconBell1} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="464:6579" data-name="Body">
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="464:6580" data-name="Head">
                      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6581">
                        Reminder
                      </p>
                      <Badge className="bg-[var(--neu-w,#eef0f3)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="SMS" showDot={false} />
                      <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Sent" showDot={false} tone="Good" />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="464:6588">
                      Reminder: your appointment is tomorrow at 11:00 with Dr. Sara Fawzy.
                    </p>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="464:6589">
                      To +20 128 774 0093 · Sent Dec 14, 11:00
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="496:12932" data-name="Message · Message from staff">
                  <div className="bg-[var(--good-w,#e6f5e9)] content-stretch flex items-center justify-center relative rounded-[9px] shrink-0 size-[32px]" data-node-id="496:12933" data-name="Icon">
                    <div className="relative shrink-0 size-[16px]" data-node-id="496:12944" data-name="Icon/mail">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconMail1} />
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="496:12935" data-name="Body">
                    <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="496:12936" data-name="Head">
                      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="496:12937">
                        Message from staff
                      </p>
                      <Badge className="bg-[var(--neu-w,#eef0f3)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="WhatsApp" showDot={false} />
                      <Badge className="bg-[var(--good-w,#e6f5e9)] content-stretch flex gap-[6px] h-[24px] items-center px-[9px] relative rounded-[var(--r-pill,999px)] shrink-0" label="Sent" showDot={false} tone="Good" />
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] min-w-full not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] w-[min-content]" data-node-id="496:12940">
                      Hello Nour, Dr. Sara Fawzy is running about 30 minutes late today. Sorry for the wait. Al Noor Medical Group
                    </p>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] w-[min-content]" data-node-id="496:12941">
                      To +20 128 774 0093 · Sent Dec 15, 10:32 · by Mai Hossam
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink3,#646e7f)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="464:6590">{`The recipient address is a snapshot. Editing the patient later doesn't change it.`}</p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[400px]" data-node-id="464:6517" data-name="Side">
            <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:6601" data-name="Card · Visit">
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:6602" data-name="Header">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:6603" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6604" data-name="Icon/activity">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconActivity} />
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="464:6606" data-name="Title">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="464:6607">
                    Visit
                  </p>
                </div>
              </div>
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-md,14px)] w-full" data-node-id="464:6600">{`No visit yet. It's created when the patient checks in.`}</p>
            </div>
            <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:6617" data-name="Card · Status history">
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:6618" data-name="Header">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:6619" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6620" data-name="Icon/clock">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconClock1} />
                  </div>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:6623" data-name="Title">
                  <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:6624">
                    Status history
                  </p>
                  <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:6625">
                    1 change
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="464:6608" data-name="Timeline">
                <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:6609" data-name="Event">
                  <div className="h-[16px] relative shrink-0 w-[12px]" data-node-id="464:6611" data-name="Dot wrap">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDotWrap} />
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start min-w-px relative" data-node-id="464:6612" data-name="Body">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)] whitespace-nowrap" data-node-id="464:6613">
                      Confirmed
                    </p>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)] whitespace-nowrap" data-node-id="464:6614">
                      Dec 12, 14:02 · Rana Adel
                    </p>
                    <div className="bg-[var(--surf2,#f0f2f5)] content-stretch flex flex-col items-start px-[10px] py-[8px] relative rounded-[8px] shrink-0 w-full" data-node-id="464:6615" data-name="Reason">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-sm,13px)] w-full" data-node-id="464:6616">
                        Booked at reception
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:6657" data-name="Card · Related">
              <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:6658" data-name="Header">
                <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:6659" data-name="Icon tile">
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6660" data-name="Icon/arrow">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow} />
                  </div>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-node-id="464:6662" data-name="Title">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.3] not-italic relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)] whitespace-nowrap" data-node-id="464:6663">
                    Related
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="464:6626" data-name="Links">
                <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:6627" data-name="Link · Patient profile">
                  <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:6628" data-name="Icon tile">
                    <div className="relative shrink-0 size-[16px]" data-node-id="464:6629" data-name="Icon/users">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconUsers} />
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:6633" data-name="Text">
                    <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:6634">
                      Patient profile
                    </p>
                    <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:6635">
                      Contacts, history and documents
                    </p>
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6636" data-name="Icon/arrow">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                  </div>
                </div>
                <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:6638" data-name="Link · Doctor schedule">
                  <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:6639" data-name="Icon tile">
                    <div className="relative shrink-0 size-[16px]" data-node-id="464:6640" data-name="Icon/cal">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconCal1} />
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:6643" data-name="Text">
                    <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:6644">
                      Doctor schedule
                    </p>
                    <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:6645">
                      Working hours and leave
                    </p>
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6646" data-name="Icon/arrow">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                  </div>
                </div>
                <div className="border border-[var(--line,#e3e6eb)] border-solid content-stretch flex gap-[12px] items-center px-[12px] py-[10px] relative rounded-[10px] shrink-0 w-full" data-node-id="464:6648" data-name="Link · All appointments">
                  <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:6649" data-name="Icon tile">
                    <div className="relative shrink-0 size-[16px]" data-node-id="464:6650" data-name="Icon/list">
                      <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconList} />
                    </div>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:6652" data-name="Text">
                    <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:6653">
                      All appointments
                    </p>
                    <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:6654">
                      Back to the appointment list
                    </p>
                  </div>
                  <div className="relative shrink-0 size-[16px]" data-node-id="464:6655" data-name="Icon/arrow">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconArrow1} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[var(--surf,white)] border border-[var(--line,#e3e6eb)] border-solid content-stretch flex flex-col gap-[16px] items-start overflow-clip pb-[20px] pt-[18px] px-[20px] relative rounded-[12px] shrink-0 w-full" data-node-id="464:6677" data-name="Card · Change history">
          <div className="content-stretch flex gap-[12px] items-start relative shrink-0 w-full" data-node-id="464:6678" data-name="Header">
            <div className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[10px] shrink-0 size-[34px]" data-node-id="464:6679" data-name="Icon tile">
              <div className="relative shrink-0 size-[16px]" data-node-id="464:6680" data-name="Icon/list">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIconList} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:6682" data-name="Title">
              <p className="font-['Inter:Semi_Bold'] font-semibold leading-[1.3] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-lg,16px)]" data-node-id="464:6683">
                Change history
              </p>
              <p className="font-['Inter:Regular'] font-normal leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:6684">
                Every change to this record, from the audit log.
              </p>
            </div>
          </div>
          <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-node-id="464:6664" data-name="Changes">
            <div className="content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="464:6665" data-name="Change">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="RA" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:6668" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:6669">
                  Appointment for Nour Ibrahim with Dr. Sara Fawzy on Dec 15, 11:00 booked
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:6670">
                  Rana Adel · Dec 12, 14:02
                </p>
              </div>
            </div>
            <div className="border-[var(--line,#e3e6eb)] border-solid border-t content-stretch flex gap-[12px] items-center py-[10px] relative shrink-0 w-full" data-node-id="464:6671" data-name="Change">
              <Avatar className="bg-[var(--pri-w,#e8f2ff)] content-stretch flex items-center justify-center relative rounded-[15px] shrink-0 size-[30px]" initials="SY" />
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Inter:Regular'] font-normal gap-[2px] items-start min-w-px not-italic relative whitespace-nowrap" data-node-id="464:6674" data-name="Text">
                <p className="leading-[1.45] relative shrink-0 text-[color:var(--ink,#0f1623)] text-[length:var(--fs-md,14px)]" data-node-id="464:6675">
                  Reminder sent to +20 128 774 0093
                </p>
                <p className="leading-[1.4] relative shrink-0 text-[color:var(--ink2,#566070)] text-[length:var(--fs-sm,13px)]" data-node-id="464:6676">
                  System · Dec 14, 11:00
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
