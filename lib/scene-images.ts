/** Maps a Scene.imageKey to a generated illustration in /public/images. */
const sceneImageMap: Record<string, string> = {
  mine_foreman: '/images/scene-mine-foreman.png',
  mine_chapel: '/images/scene-mine-chapel.png',
  mine_locked_room: '/images/scene-mine-locked-room.png',
  mine_collapse: '/images/scene-mine-collapse.png',
}

export function getSceneImage(imageKey?: string): string {
  if (imageKey && sceneImageMap[imageKey]) return sceneImageMap[imageKey]
  return '/images/scene-mine-foreman.png'
}
