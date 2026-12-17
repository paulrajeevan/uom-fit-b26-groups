// Shared validation, compatibility, and merge rules for UoM FIT B26 Microcontroller Project

export const SRI_LANKA_DISTRICTS = [
  "Ampara",
  "Anuradhapura",
  "Badulla",
  "Batticaloa",
  "Colombo",
  "Galle",
  "Gampaha",
  "Hambantota",
  "Jaffna",
  "Kalutara",
  "Kandy",
  "Kegalle",
  "Kilinochchi",
  "Kurunegala",
  "Mannar",
  "Matale",
  "Matara",
  "Monaragala",
  "Mullaitivu",
  "Nuwara Eliya",
  "Polonnaruwa",
  "Puttalam",
  "Ratnapura",
  "Trincomalee",
  "Vavuniya"
];

export const ROLES = {
  IT_M: { code: "IT_M", label: "IT Boy", short: "IT (M)", stream: "IT", gender: "M" },
  IT_F: { code: "IT_F", label: "IT Girl", short: "IT (F)", stream: "IT", gender: "F" },
  ITM_M: { code: "ITM_M", label: "ITM Boy", short: "ITM (M)", stream: "ITM", gender: "M" },
  ITM_F: { code: "ITM_F", label: "ITM Girl", short: "ITM (F)", stream: "ITM", gender: "F" }
};

export const ROLE_KEYS = ["IT_M", "IT_F", "ITM_M", "ITM_F"];

export const COMBOS = {
  COMBO_A: {
    id: "COMBO_A",
    name: "Combo A (Standard 3M:2F)",
    description: "2 IT Boys, 1 IT Girl, 1 ITM Boy, 1 ITM Girl",
    counts: { IT_M: 2, IT_F: 1, ITM_M: 1, ITM_F: 1 }
  },
  COMBO_B: {
    id: "COMBO_B",
    name: "Combo B (2M:3F, No ITM Boy)",
    description: "2 IT Boys, 2 IT Girls, 1 ITM Girl",
    counts: { IT_M: 2, IT_F: 2, ITM_M: 0, ITM_F: 1 }
  },
  COMBO_C: {
    id: "COMBO_C",
    name: "Combo C (3M:2F, No ITM Boy)",
    description: "3 IT Boys, 1 IT Girl, 1 ITM Girl",
    counts: { IT_M: 3, IT_F: 1, ITM_M: 0, ITM_F: 1 }
  }
};

export const INDEX_NO_REGEX = /^26\d{4}[A-Z]$/;

/**
 * Validates UoM FIT Batch 26 index number strictly:
 * Must start with '26', followed by 4 digits, ending with 1 CAPITAL letter (e.g. 264123A).
 */
export function isValidIndexNo(raw) {
  if (typeof raw !== "string") return false;
  return INDEX_NO_REGEX.test(raw.trim());
}

/**
 * Normalizes Sri Lankan mobile numbers to 947XXXXXXXX format.
 * Returns null if invalid.
 */
export function normalizeSriLankanPhone(raw) {
  if (typeof raw !== "string") return null;
  const cleaned = raw.replace(/[\s\-()+]/g, "");
  let normalized = null;
  if (/^947\d{8}$/.test(cleaned)) {
    normalized = cleaned;
  } else if (/^07\d{8}$/.test(cleaned)) {
    normalized = "94" + cleaned.slice(1);
  } else if (/^7\d{8}$/.test(cleaned)) {
    normalized = "94" + cleaned;
  }
  return normalized;
}

/**
 * Validates a list of 1..5 group members against official B26 combinations and district diversity rules.
 */
export function validateGroupMembers(members, minDistricts = 3) {
  const safeMinDistricts = Math.max(1, Math.min(5, Number(minDistricts) || 3));
  const errors = [];

  if (!Array.isArray(members) || members.length === 0) {
    return {
      isValidPartial: false,
      isCompleteValid: false,
      errors: ["Group must have at least 1 member."],
      memberCount: 0,
      remainingSlots: 5,
      roleCounts: { IT_M: 0, IT_F: 0, ITM_M: 0, ITM_F: 0 },
      uniqueDistricts: [],
      districtsNeeded: safeMinDistricts,
      districtFeasible: false,
      mustBeNewDistrict: false,
      reachableCombos: [],
      neededRolesUnion: {},
      comboBreakdowns: []
    };
  }

  if (members.length > 5) {
    errors.push("Group cannot have more than 5 members.");
  }

  const roleCounts = { IT_M: 0, IT_F: 0, ITM_M: 0, ITM_F: 0 };
  const districtSet = new Set();

  for (let i = 0; i < members.length; i++) {
    const m = members[i];
    if (!m || typeof m !== "object") {
      errors.push(`Member ${i + 1} is invalid.`);
      continue;
    }
    const name = String(m.name || "").trim();
    if (!name) {
      errors.push(`Member ${i + 1} must have a name.`);
    }
    if (!ROLE_KEYS.includes(m.role)) {
      errors.push(`Member ${i + 1} has an invalid role.`);
    } else {
      roleCounts[m.role] += 1;
    }
    const district = String(m.district || "").trim();
    if (!SRI_LANKA_DISTRICTS.includes(district)) {
      errors.push(`Member ${i + 1} has an invalid Sri Lankan district ("${district}").`);
    } else {
      districtSet.add(district);
    }
  }

  const uniqueDistricts = Array.from(districtSet);
  const remainingSlots = Math.max(0, 5 - members.length);
  const districtsNeeded = Math.max(0, safeMinDistricts - uniqueDistricts.length);
  const districtFeasible = districtsNeeded <= remainingSlots;
  const mustBeNewDistrict = remainingSlots > 0 && districtsNeeded === remainingSlots;

  if (!districtFeasible) {
    errors.push(
      `District rule impossible: ${uniqueDistricts.length} district(s) covered with only ${remainingSlots} slot(s) left (need at least ${safeMinDistricts} districts).`
    );
  }

  const reachableCombos = [];
  const comboBreakdowns = [];
  const neededRolesUnion = { IT_M: 0, IT_F: 0, ITM_M: 0, ITM_F: 0 };

  for (const combo of Object.values(COMBOS)) {
    let fits = true;
    const missing = {};
    for (const r of ROLE_KEYS) {
      if (roleCounts[r] > combo.counts[r]) {
        fits = false;
      } else if (combo.counts[r] > roleCounts[r]) {
        missing[r] = combo.counts[r] - roleCounts[r];
      }
    }
    if (fits) {
      reachableCombos.push(combo.id);
      comboBreakdowns.push({
        id: combo.id,
        name: combo.name,
        missing
      });
      for (const r of ROLE_KEYS) {
        if ((missing[r] || 0) > neededRolesUnion[r]) {
          neededRolesUnion[r] = missing[r];
        }
      }
    }
  }

  if (reachableCombos.length === 0) {
    errors.push(
      "Current member roles exceed every approved combination (Combo A, Combo B, or Combo C)."
    );
  }

  const isValidPartial = errors.length === 0 && reachableCombos.length > 0 && districtFeasible;
  const isCompleteValid =
    isValidPartial && members.length === 5 && uniqueDistricts.length >= safeMinDistricts;

  return {
    isValidPartial,
    isCompleteValid,
    errors,
    memberCount: members.length,
    remainingSlots,
    roleCounts,
    uniqueDistricts,
    districtsNeeded,
    districtFeasible,
    mustBeNewDistrict,
    reachableCombos,
    neededRolesUnion,
    comboBreakdowns
  };
}

/**
 * Checks whether a solo student can join a group cleanly.
 */
export function checkStudentCompatibility(student, groupMembers, minDistricts = 3) {
  if (!student || !Array.isArray(groupMembers) || groupMembers.length >= 5) {
    return {
      compatible: false,
      score: 0,
      reasons: ["Group is already full."],
      completesGroup: false
    };
  }

  const before = validateGroupMembers(groupMembers, minDistricts);
  const after = validateGroupMembers(
    [
      ...groupMembers,
      { name: student.name || "Candidate", role: student.role, district: student.district }
    ],
    minDistricts
  );

  if (!after.isValidPartial) {
    return {
      compatible: false,
      score: 0,
      reasons: after.errors,
      completesGroup: false
    };
  }

  const reasons = [];
  let score = 50;

  const addsNewDistrict = !before.uniqueDistricts.includes(student.district);
  if (addsNewDistrict) {
    score += 30;
    reasons.push(`Adds new district (${student.district})`);
  } else {
    reasons.push(`Shares district (${student.district}), still meets ${minDistricts}-district path`);
  }

  if (after.isCompleteValid) {
    score += 20;
    reasons.push(`Completes valid 5-member team (${after.reachableCombos.join(" / ")})`);
  } else {
    reasons.push(`Fits ${after.reachableCombos.join(" / ")}`);
  }

  return {
    compatible: true,
    score,
    reasons,
    completesGroup: after.isCompleteValid
  };
}

/**
 * Finds pairs of open groups that can merge into a valid 5-member (or 4-member) group.
 */
export function findMergeSuggestions(openGroups, minDistricts = 3) {
  const suggestions = [];
  if (!Array.isArray(openGroups) || openGroups.length < 2) return suggestions;

  for (let i = 0; i < openGroups.length; i++) {
    const a = openGroups[i];
    if (!a || !Array.isArray(a.members) || a.members.length >= 5) continue;

    for (let j = i + 1; j < openGroups.length; j++) {
      const b = openGroups[j];
      if (!b || !Array.isArray(b.members) || b.members.length >= 5) continue;

      const combinedLen = a.members.length + b.members.length;
      if (combinedLen !== 5 && combinedLen !== 4) continue;

      const combinedMembers = [...a.members, ...b.members];
      const validation = validateGroupMembers(combinedMembers, minDistricts);
      if (!validation.isValidPartial) continue;

      suggestions.push({
        type: combinedLen === 5 ? "COMPLETE_5" : "PARTIAL_4",
        combinedCount: combinedLen,
        matchedCombos: validation.reachableCombos,
        uniqueDistricts: validation.uniqueDistricts,
        neededRolesUnion: validation.neededRolesUnion,
        mustBeNewDistrict: validation.mustBeNewDistrict,
        groupA: {
          id: a.id,
          team_name: a.team_name,
          leader_name: a.leader_name,
          leader_whatsapp: a.leader_whatsapp,
          memberCount: a.members.length,
          roleCounts: a.validation?.roleCounts || {}
        },
        groupB: {
          id: b.id,
          team_name: b.team_name,
          leader_name: b.leader_name,
          leader_whatsapp: b.leader_whatsapp,
          memberCount: b.members.length,
          roleCounts: b.validation?.roleCounts || {}
        }
      });
    }
  }

  suggestions.sort((x, y) => {
    if (x.type !== y.type) return x.type === "COMPLETE_5" ? -1 : 1;
    return y.uniqueDistricts.length - x.uniqueDistricts.length;
  });

  return suggestions;
}
