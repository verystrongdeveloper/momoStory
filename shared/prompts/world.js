const { canonicalCharacterName } = require('./speakerNames');

function isGenshin(name) {
  return canonicalCharacterName(name) === '호두';
}

function sameWorld(main, guest) {
  return isGenshin(main) === isGenshin(guest);
}

const TRAVELER_PROFILE = '[여행자의 설정] 원신의 티바트를 여행하며 리월에서 호두와 친해진 여행자다. 리월의 풍경과 풍습에 맞춰 여행자의 시점으로 쓴다.';
const GENSHIN_BACKGROUNDS = ['BG_BambooForest.jpg', 'BG_ForestRoad2.jpg', 'BG_Beachside.jpg', 'BG_CampSite.jpg'];
module.exports = { isGenshin, sameWorld, TRAVELER_PROFILE, GENSHIN_BACKGROUNDS };
