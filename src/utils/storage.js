const KEY = 'proposal-state'

export function getState() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {}
  } catch {
    return {}
  }
}

export function setState(patch) {
  const next = { ...getState(), ...patch }
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // private mode / storage full — the flow still works, it just won't survive a reload
  }
  return next
}
