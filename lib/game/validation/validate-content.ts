import type { StateValidationContent } from '@/lib/game/engine/engine-types'
import type { Effect, Requirement, ValidationIssue } from '@/types/game'

const resourceKeys = new Set(['influence', 'coin', 'leverage', 'resolve'])
const regionStatKeys = new Set(['power', 'people', 'wealth', 'order', 'fear'])

function issue(
  id: string,
  message: string,
  scope: string,
  severity: ValidationIssue['severity'] = 'warning',
): ValidationIssue {
  return { id, message, scope, severity }
}

export function validateContent(content: StateValidationContent): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const sceneIds = new Set(content.scenes.map((scene) => scene.id))
  const choiceIds = new Set(content.choices.map((choice) => choice.id))
  const endingIds = new Set(content.tale.endings.map((ending) => ending.id))
  const routeKeys = new Set(content.routes.map((route) => route.key))
  const cardIds = new Set(content.cards.map((card) => card.id))
  const riskIds = new Set(content.risks.map((risk) => risk.id))
  const clockIds = new Set(content.tale.initialClocks.map((clock) => clock.id))

  if (!content.tale.startSceneId) {
    issues.push(issue('missing_start_scene_id', 'Tale has no startSceneId.', `Tale · ${content.tale.title}`, 'critical'))
  } else if (!sceneIds.has(content.tale.startSceneId)) {
    issues.push(issue('missing_start_scene', `startSceneId "${content.tale.startSceneId}" does not exist.`, `Tale · ${content.tale.title}`, 'critical'))
  }

  if (!content.tale.endings.some((ending) => ending.isFallback)) {
    issues.push(issue('missing_fallback', `Tale "${content.tale.title}" has no fallback ending.`, `Tale · ${content.tale.title}`, 'critical'))
  }

  content.scenes.forEach((scene) => {
    if (!scene.title || !scene.body) {
      issues.push(issue(`scene_copy_${scene.id}`, 'Scene is missing title or body.', `Scene · ${scene.id}`, 'critical'))
    }
    scene.choiceIds.forEach((choiceId) => {
      if (!choiceIds.has(choiceId)) {
        issues.push(issue(`missing_choice_${choiceId}`, `Scene references missing choice "${choiceId}".`, `Scene · ${scene.title}`, 'critical'))
      }
    })
    const exits = content.choices.filter((choice) => choice.sceneId === scene.id)
    if (scene.choiceIds.length === 0 && exits.every((choice) => !choice.endingId)) {
      issues.push(issue(`dead_scene_${scene.id}`, `Scene "${scene.title}" has no choices and no ending.`, `Scene · ${scene.title}`))
    }
  })

  const validateRequirement = (requirement: Requirement, scope: string) => {
    if (requirement.type === 'resource_at_least' && !resourceKeys.has(requirement.target)) {
      issues.push(issue(`bad_req_resource_${requirement.id}`, `Requirement references missing resource "${requirement.target}".`, scope))
    }
    if ((requirement.type === 'region_stat_at_least' || requirement.type === 'region_stat_at_most') && !regionStatKeys.has(requirement.target)) {
      issues.push(issue(`bad_req_stat_${requirement.id}`, `Requirement references missing region stat "${requirement.target}".`, scope))
    }
    if (requirement.type === 'route_at_least' && !routeKeys.has(requirement.target)) {
      issues.push(issue(`bad_req_route_${requirement.id}`, `Requirement references missing route "${requirement.target}".`, scope))
    }
    if ((requirement.type === 'has_card' || requirement.type === 'not_has_card') && !cardIds.has(requirement.target)) {
      issues.push(issue(`bad_req_card_${requirement.id}`, `Requirement references missing card "${requirement.target}".`, scope))
    }
    if ((requirement.type === 'clock_at_least' || requirement.type === 'clock_at_most') && !clockIds.has(requirement.target)) {
      issues.push(issue(`bad_req_clock_${requirement.id}`, `Requirement references missing clock "${requirement.target}".`, scope))
    }
  }

  const validateEffect = (effect: Effect, scope: string) => {
    if (effect.type === 'resource_add' && !resourceKeys.has(effect.target)) {
      issues.push(issue(`bad_eff_resource_${effect.id}`, `Effect references missing resource "${effect.target}".`, scope))
    }
    if (effect.type === 'region_stat_add' && !regionStatKeys.has(effect.target)) {
      issues.push(issue(`bad_eff_stat_${effect.id}`, `Effect references missing region stat "${effect.target}".`, scope))
    }
    if (effect.type === 'route_add' && !routeKeys.has(effect.target)) {
      issues.push(issue(`bad_eff_route_${effect.id}`, `Effect references missing route "${effect.target}".`, scope))
    }
    if ((effect.type === 'add_card' || effect.type === 'remove_card') && !cardIds.has(effect.target)) {
      issues.push(issue(`bad_eff_card_${effect.id}`, `Effect references missing card "${effect.target}".`, scope))
    }
    if ((effect.type === 'activate_risk' || effect.type === 'resolve_risk') && !riskIds.has(effect.target)) {
      issues.push(issue(`bad_eff_risk_${effect.id}`, `Effect references missing risk "${effect.target}".`, scope))
    }
    if (effect.type === 'clock_add' && !clockIds.has(effect.target)) {
      issues.push(issue(`bad_eff_clock_${effect.id}`, `Effect references missing clock "${effect.target}".`, scope))
    }
  }

  content.choices.forEach((choice) => {
    const scope = `Choice · ${choice.label || choice.id}`
    if (!choice.label) issues.push(issue(`choice_label_${choice.id}`, 'Choice is missing label.', scope, 'critical'))
    if (choice.nextSceneId && !sceneIds.has(choice.nextSceneId)) {
      issues.push(issue(`bad_next_${choice.id}`, `Choice points to missing scene "${choice.nextSceneId}".`, scope, 'critical'))
    }
    if (choice.endingId && !endingIds.has(choice.endingId)) {
      issues.push(issue(`bad_ending_${choice.id}`, `Choice points to missing ending "${choice.endingId}".`, scope, 'critical'))
    }
    choice.requirements.forEach((requirement) => validateRequirement(requirement, scope))
    ;[...choice.costs, ...choice.visibleEffects, ...choice.hiddenEffects].forEach((effect) => validateEffect(effect, scope))
  })

  content.tale.endings.forEach((ending) => {
    if (!ending.title || !ending.summary) {
      issues.push(issue(`ending_copy_${ending.id}`, `Ending "${ending.id}" is missing title or summary.`, `Ending · ${ending.id}`, 'critical'))
    }
    ending.requirements?.forEach((requirement) => validateRequirement(requirement, `Ending · ${ending.title}`))
    const reachable = content.choices.some((choice) => choice.endingId === ending.id)
    if (!ending.isFallback && !reachable) {
      issues.push(issue(`unreachable_ending_${ending.id}`, `Ending "${ending.title}" may be unreachable.`, `Ending · ${ending.title}`, 'info'))
    }
  })

  return issues
}
