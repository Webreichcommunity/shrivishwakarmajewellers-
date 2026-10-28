const INTRO_KEY = 'svj-intro-viewed'

export function shouldShowSiteIntro() {
  try {
    return sessionStorage.getItem(INTRO_KEY) !== 'true'
  } catch {
    return true
  }
}

export function markSiteIntroViewed() {
  try {
    sessionStorage.setItem(INTRO_KEY, 'true')
  } catch {
    // The animation still completes when browser storage is unavailable.
  }
}
