import { Lang } from './types';

export interface I18nStrings {
  appTitle: string;
  appSubtitle: string;
  tagline: string;
  nicknameLabel: string;
  nicknamePlaceholder: string;
  avatarPickLabel: string;
  female: string;
  male: string;
  femaleShort: string;
  maleShort: string;
  enterRoom: string;
  defaultNickname: string;

  // Actions
  actStudy: string;
  actNap: string;
  actPen: string;
  actPage: string;
  actBathroom: string;

  // Statuses
  studying: string;
  napping: string;
  away: string;
  walking: string;
  openSeat: string;
  mySeat: string;
  freeSeat: string;
  privateBooth: string;
  sharedDesk: string;

  // Menu
  soundLabel: string;
  langLabel: string;
  avatarLabel: string;
  rentBoothBtn: string;
  postNoteBtn: string;
  watchAdBtn: string;
  shopBtn: string;
  shopSoon: string;
  switchProfileBtn: string;
  coinsUnit: string;

  // Modals
  rentModalTitle: string;
  rentDesc: string;
  selectBooth: string;
  selectDuration: string;
  hourUnit: string;
  rentConfirm: string;
  rentSuccess: string;
  notEnoughCoins: string;
  boothOccupied: string;
  alreadyOwnBooth: string;
  rentalExpired: string;
  remainingRental: string;

  noteModalTitle: string;
  noteEmpty: string;
  notePlaceholder: string;
  noteSubmit: string;
  noteLimitReached: string;
  noteNeedText: string;
  noteAdded: string;
  noteRemove: string;
  noteRemoved: string;
  noteRemoveDenied: string;
  notePickTarget: string;
  noteClose: string;

  adModalTitle: string;
  adSponsorTitle: string;
  adSponsorDesc: string;
  adWatching: string;
  adCancel: string;
  adRewardSuccess: string;
  adQuotaEmpty: string;

  profileModalTitle: string;
  profileCreateTitle: string;
  profileSwitchLabel: string;
  profileSaveBtn: string;

  // Toasts
  toastSeated: string;
  toastTimerPaused: string;
  toastTimerStarted: string;
  toastTimerDone: string;
  toastNapStart: string;
  toastBathroom: string;
  toastPenClick: string;
  toastPageTurn: string;
  toastCannotWhileAway: string;
  toastCannotWhileNap: string;
  toastSeatTaken: string;
  toastBlocked: string;
  toastWalkBack: string;
  toastLangSwitched: string;
  toastPrivateBoothOccupied: string;
  toastPrivateBoothNeedRent: string;
  toastPrivateBoothAlreadyOther: string;
  boothMineBadge: string;

  // Cross-device Account Sync
  syncBtnLabel: string;
  syncModalTitle: string;
  syncStatusSynced: string;
  syncStatusSyncing: string;
  syncStatusSignedOut: string;
  syncStatusUnconfigured: string;
  syncStatusError: string;
  syncGoogleBtn: string;
  syncOrEmail: string;
  syncEmailPlaceholder: string;
  syncSendLinkBtn: string;
  syncLinkSent: string;
  syncInvalidEmail: string;
  syncNowBtn: string;
  syncSignOutBtn: string;
  syncSignedOutToast: string;
  syncDoneToast: string;
  syncDesc: string;
  syncUnconfiguredHint: string;
  syncLastUpdated: string;
  syncAccountLabel: string;
}

const KO: I18nStrings = {
  appTitle: '조용한 나만의 공부방',
  appSubtitle: 'Quiet Study Room',
  tagline: '따뜻한 나무 책상과 잔잔한 불빛 아래, 함께 조용히 집중하는 가상 독서실',
  nicknameLabel: '열람증 닉네임',
  nicknamePlaceholder: '예: 다람쥐, 수빈',
  avatarPickLabel: '아바타 선택',
  female: '여학생',
  male: '남학생',
  femaleShort: '여',
  maleShort: '남',
  enterRoom: '공부방 입장하기',
  defaultNickname: '공부하는 다람쥐',

  actStudy: '공부하기',
  actNap: '낮잠',
  actPen: '펜 딸깍',
  actPage: '페이지 넘기기',
  actBathroom: '화장실',

  studying: '공부 중',
  napping: '낮잠 중',
  away: '자리 비움',
  walking: '이동 중',
  openSeat: '빈 자리',
  mySeat: '내 자리',
  freeSeat: '자유석',
  privateBooth: '개인 부스',
  sharedDesk: '공용 책상',

  soundLabel: '사운드 (BGM & 효과음)',
  langLabel: '언어 / Language',
  avatarLabel: '아바타',
  rentBoothBtn: '개인 부스 대여하기',
  postNoteBtn: '포스트잇 남기기',
  watchAdBtn: '광고 보고 코인 얻기 (+10)',
  shopBtn: '상점',
  shopSoon: '준비 중',
  switchProfileBtn: '프로필',
  coinsUnit: '코인',

  rentModalTitle: '개인 부스 대여',
  rentDesc: '코인을 사용해 뒷벽의 조용한 개인 부스를 대여할 수 있습니다. 대여가 끝나면 자동으로 반납됩니다.',
  selectBooth: '부스 선택',
  selectDuration: '대여 시간',
  hourUnit: '시간',
  rentConfirm: '대여하기',
  rentSuccess: '부스 대여가 완료되었습니다! 자리에 앉아 집중해 보세요.',
  notEnoughCoins: '코인이 부족합니다. 광고 시청으로 코인을 모아보세요.',
  boothOccupied: '다른 이용자가 사용 중인 부스입니다.',
  alreadyOwnBooth: '이미 대여 중인 부스가 있습니다.',
  rentalExpired: '개인 부스 대여 시간이 종료되어 반납되었습니다.',
  remainingRental: '남은 대여 시간',

  noteModalTitle: '책상 포스트잇',
  noteEmpty: '아직 남겨진 포스트잇이 없습니다.',
  notePlaceholder: '응원의 한 마디 (최대 40자)',
  noteSubmit: '붙이기',
  noteLimitReached: '이 부스에는 최대 8장까지만 붙일 수 있습니다.',
  noteNeedText: '메모 내용을 입력해 주세요.',
  noteAdded: '포스트잇을 남겼습니다.',
  noteRemove: '떼기',
  noteRemoved: '포스트잇을 떼었습니다.',
  noteRemoveDenied: '부스를 대여 중일 때만 포스트잇을 뗄 수 있어요.',
  notePickTarget: '포스트잇을 남길 부스/책상을 선택하세요',
  noteClose: '닫기',

  adModalTitle: '후원 광고 시청',
  adSponsorTitle: '조용한 독서실 후원 브레이크',
  adSponsorDesc: '30초 동안 잠시 눈을 쉬고 코인 +10을 받아가세요. (하루 최대 5회)',
  adWatching: '남은 시간',
  adCancel: '그만 보기',
  adRewardSuccess: '+10 코인을 받았습니다!',
  adQuotaEmpty: '오늘의 광고 시청 횟수(5회)를 모두 사용했습니다.',

  profileModalTitle: '열람증 프로필 관리',
  profileCreateTitle: '새 열람증 만들기 / 이름 변경',
  profileSwitchLabel: '저장된 열람증 불러오기',
  profileSaveBtn: '적용하기',

  toastSeated: '자리에 앉았습니다. 차분히 공부를 시작해 보세요.',
  toastTimerPaused: '자리에서 일어나 집중 타이머가 일시정지되었습니다.',
  toastTimerStarted: '집중 타이머를 시작했습니다.',
  toastTimerDone: '30분 집중 세션을 완료했습니다! 잠깐 쉬어가세요.',
  toastNapStart: '잠시 엎드려 휴식을 취합니다...',
  toastBathroom: '화장실에 다녀옵니다. (자리 비움)',
  toastPenClick: '딸깍— 펜을 쥐고 다시 집중합니다.',
  toastPageTurn: '사락— 다음 페이지로 조용히 넘어갑니다.',
  toastCannotWhileAway: '자리에 앉은 상태에서만 사용할 수 있습니다.',
  toastCannotWhileNap: '낮잠 중에는 할 수 없습니다. 먼저 공부하기를 눌러주세요.',
  toastSeatTaken: '이미 다른 사람이 이용 중인 자리입니다.',
  toastBlocked: '그곳으로는 이동할 수 없습니다.',
  toastWalkBack: '내 자리로 걸어갑니다...',
  toastLangSwitched: '언어가 한국어로 변경되었습니다.',
  toastPrivateBoothOccupied: '이미 사용 중인 개인 부스입니다.',
  toastPrivateBoothNeedRent: '개인 부스는 대여 후 이용할 수 있습니다.',
  toastPrivateBoothAlreadyOther: '이미 대여 중인 부스가 있어 다른 개인 부스에는 앉을 수 없습니다.',
  boothMineBadge: '내 대여 부스',

  syncBtnLabel: '계정 동기화',
  syncModalTitle: '계정 및 기기 간 동기화',
  syncStatusSynced: '클라우드 동기화됨',
  syncStatusSyncing: '동기화 중...',
  syncStatusSignedOut: '로컬 저장 중 (미로그인)',
  syncStatusUnconfigured: '로컬 모드 (클라우드 미설정)',
  syncStatusError: '동기화 오류 (로컬 유지)',
  syncGoogleBtn: 'Google로 로그인하여 동기화',
  syncOrEmail: '또는 이메일 매직 링크',
  syncEmailPlaceholder: '이메일 주소 (예: study@example.com)',
  syncSendLinkBtn: '로그인 링크 보내기',
  syncLinkSent: '이메일로 로그인 링크를 보냈습니다. 메일함을 확인해 주세요!',
  syncInvalidEmail: '올바른 이메일 주소를 입력해 주세요.',
  syncNowBtn: '지금 동기화',
  syncSignOutBtn: '로그아웃',
  syncSignedOutToast: '로그아웃되었습니다. 로컬 저장 모드로 전환합니다.',
  syncDoneToast: '클라우드 계정과 동기화되었습니다!',
  syncDesc: 'Google 또는 이메일로 로그인하면 닉네임, 아바타, 코인, 대여 중인 개인 부스가 다른 브라우저와 기기에서도 유지됩니다.',
  syncUnconfiguredHint: '현재 브라우저 로컬 저장소로 동작 중입니다. 기기 간 동기화를 사용하려면 VITE_SUPABASE_URL 및 VITE_SUPABASE_ANON_KEY 설정과 supabase/schema.sql 적용이 필요합니다.',
  syncLastUpdated: '최근 동기화',
  syncAccountLabel: '연결된 계정',
};

const EN: I18nStrings = {
  appTitle: '조용한 나만의 공부방',
  appSubtitle: 'Quiet Study Room',
  tagline: 'A warm, slow-paced virtual Korean study room to focus quietly side by side.',
  nicknameLabel: 'Study Pass Nickname',
  nicknamePlaceholder: 'e.g. Miso, Joon',
  avatarPickLabel: 'Choose Avatar',
  female: 'Female',
  male: 'Male',
  femaleShort: 'F',
  maleShort: 'M',
  enterRoom: 'Enter Study Room',
  defaultNickname: 'Study Guest',

  actStudy: 'Study',
  actNap: 'Nap',
  actPen: 'Pen Click',
  actPage: 'Page Turn',
  actBathroom: 'Bathroom',

  studying: 'Studying',
  napping: 'Napping',
  away: 'Away',
  walking: 'Walking',
  openSeat: 'Empty',
  mySeat: 'My Seat',
  freeSeat: 'Open Desk',
  privateBooth: 'Private Booth',
  sharedDesk: 'Shared Desk',

  soundLabel: 'Sound (BGM & SFX)',
  langLabel: 'Language / 언어',
  avatarLabel: 'Avatar',
  rentBoothBtn: 'Rent a Private Booth',
  postNoteBtn: 'Leave a Sticky Note',
  watchAdBtn: 'Watch Ad for Coins (+10)',
  shopBtn: 'Shop',
  shopSoon: 'Coming soon',
  switchProfileBtn: 'Profile',
  coinsUnit: 'coins',

  rentModalTitle: 'Rent a Private Booth',
  rentDesc: 'Reserve a quiet cubicle along the back wall with coins. When time expires, the booth is released.',
  selectBooth: 'Select Booth',
  selectDuration: 'Duration',
  hourUnit: 'h',
  rentConfirm: 'Reserve',
  rentSuccess: 'Booth reserved! Walking over to your private desk.',
  notEnoughCoins: 'Not enough coins. Watch a short ad to earn more.',
  boothOccupied: 'This booth is currently occupied.',
  alreadyOwnBooth: 'You already have an active booth rental.',
  rentalExpired: 'Your booth rental ended and the desk was released.',
  remainingRental: 'Remaining time',

  noteModalTitle: 'Desk Sticky Notes',
  noteEmpty: 'No sticky notes here yet.',
  notePlaceholder: 'Kind study note (max 40 chars)',
  noteSubmit: 'Stick Note',
  noteLimitReached: 'Maximum 8 notes per booth reached.',
  noteNeedText: 'Please write a short note first.',
  noteAdded: 'Sticky note placed on the desk!',
  noteRemove: 'Remove',
  noteRemoved: 'Sticky note removed.',
  noteRemoveDenied: 'Only the renter of this booth can remove sticky notes.',
  notePickTarget: 'Choose a booth or desk to leave a note',
  noteClose: 'Close',

  adModalTitle: 'Sponsor Break',
  adSponsorTitle: 'Quiet Study Room Sponsor Break',
  adSponsorDesc: 'Rest your eyes for 30 seconds to earn +10 coins. (Up to 5/day)',
  adWatching: 'Time left',
  adCancel: 'Cancel',
  adRewardSuccess: 'Earned +10 coins!',
  adQuotaEmpty: 'Daily limit (5 ads/day) reached. Come back tomorrow!',

  profileModalTitle: 'Study Pass Profiles',
  profileCreateTitle: 'Create / Rename Study Pass',
  profileSwitchLabel: 'Saved Study Passes',
  profileSaveBtn: 'Apply',

  toastSeated: 'Seated at your desk. Time for calm focus.',
  toastTimerPaused: 'Left your seat — focus timer paused.',
  toastTimerStarted: 'Focus timer started.',
  toastTimerDone: '30-minute focus session complete! Take a gentle breath.',
  toastNapStart: 'Resting your head for a short nap...',
  toastBathroom: 'Stepped away for a quick break. (Away)',
  toastPenClick: 'Click— settling back into focus.',
  toastPageTurn: 'Rustle— turning smoothly to the next page.',
  toastCannotWhileAway: 'Please sit at your desk first.',
  toastCannotWhileNap: 'Wake up by tapping Study before doing that.',
  toastSeatTaken: 'Someone else is currently using that seat.',
  toastBlocked: 'Cannot walk there.',
  toastWalkBack: 'Walking back to your seat...',
  toastLangSwitched: 'Switched language to English.',
  toastPrivateBoothOccupied: 'This private booth is occupied.',
  toastPrivateBoothNeedRent: 'Please rent this private booth first to sit here.',
  toastPrivateBoothAlreadyOther: 'You already rent a booth. Return to your booth or pick an open desk.',
  boothMineBadge: 'My Rented Booth',

  syncBtnLabel: 'Account Sync',
  syncModalTitle: 'Account & Cross-Device Sync',
  syncStatusSynced: 'Cloud Synced',
  syncStatusSyncing: 'Syncing...',
  syncStatusSignedOut: 'Local Save (Not Signed In)',
  syncStatusUnconfigured: 'Local Mode (Cloud Not Set)',
  syncStatusError: 'Sync Error (Saved Locally)',
  syncGoogleBtn: 'Sign in with Google to Sync',
  syncOrEmail: 'or Email Magic Link',
  syncEmailPlaceholder: 'Enter email (e.g. study@example.com)',
  syncSendLinkBtn: 'Send Magic Link',
  syncLinkSent: 'Magic link sent! Please check your inbox to sign in.',
  syncInvalidEmail: 'Please enter a valid email address.',
  syncNowBtn: 'Sync Now',
  syncSignOutBtn: 'Sign Out',
  syncSignedOutToast: 'Signed out. Switched to local storage mode.',
  syncDoneToast: 'Synced with your cloud account!',
  syncDesc: 'Sign in with Google or email to persist your nickname, avatar, coins, and active booth rental across browsers and devices.',
  syncUnconfiguredHint: 'Saving locally on this browser. To enable live cross-device sync, configure VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY and apply supabase/schema.sql.',
  syncLastUpdated: 'Last synced',
  syncAccountLabel: 'Connected account',
};

export function t(lang: Lang): I18nStrings {
  return lang === 'ko' ? KO : EN;
}
