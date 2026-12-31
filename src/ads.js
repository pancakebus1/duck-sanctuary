// Rewarded ad abstraction. Works as a stub on web and plugs into Capacitor AdMob on iOS/Android.
export async function showRewardedAd(rewardType) {
  // When wrapped in Capacitor:
  // import { AdMob } from '@capacitor-community/admob';
  // await AdMob.prepareRewardVideoAd({ adId: 'YOUR_ADMOB_UNIT_ID' });
  // const reward = await AdMob.showRewardVideoAd();
  console.log(`[AdStub] Rewarded ad requested for: ${rewardType}`);
  return new Promise((resolve) => {
    setTimeout(() => resolve({ completed: true, rewardType }), 350);
  });
}
