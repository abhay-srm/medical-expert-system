// ─────────────────────────────────────────────────────────────────────────────
// KNOWLEDGE BASE  —  Rule-Based Medical Expert System
// Each disease has:
//   required   → symptoms that must be substantially present  (weight: 70%)
//   supporting → symptoms that strengthen the diagnosis       (weight: 30%)
// ─────────────────────────────────────────────────────────────────────────────

export interface Disease {
  id: string;
  name: string;
  required: string[];
  supporting: string[];
  description: string;
  rule: string;
  category: string;
}

export const KNOWLEDGE_BASE: Disease[] = [
  {
    id: "influenza",
    name: "Influenza",
    category: "Respiratory",
    required: ["fever", "cough", "body_ache"],
    supporting: ["fatigue", "headache", "chills", "sore_throat", "runny_nose"],
    description:
      "A highly contagious viral respiratory infection caused by influenza viruses. Characterized by sudden onset of high fever, muscle pain, and respiratory symptoms.",
    rule: "IF (fever AND cough AND body_ache) THEN Influenza [confidence boosted by: fatigue, headache, chills, sore_throat, runny_nose]",
  },
  {
    id: "common_cold",
    name: "Common Cold",
    category: "Respiratory",
    required: ["runny_nose", "sore_throat"],
    supporting: ["cough", "sneezing", "mild_fever", "fatigue", "headache"],
    description:
      "A mild viral infection of the upper respiratory tract caused by rhinoviruses. Usually self-limiting with symptoms lasting 7–10 days.",
    rule: "IF (runny_nose AND sore_throat) THEN Common Cold [confidence boosted by: cough, sneezing, mild_fever, fatigue, headache]",
  },
  {
    id: "pneumonia",
    name: "Pneumonia",
    category: "Respiratory",
    required: ["fever", "cough", "difficulty_breathing"],
    supporting: ["chest_pain", "fatigue", "chills", "rapid_breathing"],
    description:
      "An infection that inflames air sacs in one or both lungs. Caused by bacteria, viruses, or fungi. Can be life-threatening without proper treatment.",
    rule: "IF (fever AND cough AND difficulty_breathing) THEN Pneumonia [confidence boosted by: chest_pain, fatigue, chills, rapid_breathing]",
  },
  {
    id: "malaria",
    name: "Malaria",
    category: "Systemic",
    required: ["fever", "chills", "sweating"],
    supporting: ["body_ache", "headache", "nausea", "vomiting", "fatigue"],
    description:
      "A life-threatening disease caused by Plasmodium parasites transmitted through infected mosquito bites. Marked by cyclical fever and chills.",
    rule: "IF (fever AND chills AND sweating) THEN Malaria [confidence boosted by: body_ache, headache, nausea, vomiting, fatigue]",
  },
  {
    id: "gastroenteritis",
    name: "Gastroenteritis",
    category: "Digestive",
    required: ["nausea", "vomiting", "diarrhea"],
    supporting: ["abdominal_pain", "fever", "fatigue", "loss_of_appetite"],
    description:
      "Inflammation of the stomach and intestines, typically caused by viral or bacterial infection. Commonly known as stomach flu.",
    rule: "IF (nausea AND vomiting AND diarrhea) THEN Gastroenteritis [confidence boosted by: abdominal_pain, fever, fatigue, loss_of_appetite]",
  },
  {
    id: "meningitis",
    name: "Meningitis",
    category: "Neurological",
    required: ["severe_headache", "neck_stiffness", "fever"],
    supporting: ["sensitivity_to_light", "nausea", "vomiting", "confusion"],
    description:
      "Inflammation of the membranes surrounding the brain and spinal cord. A medical emergency — bacterial meningitis can be fatal within hours.",
    rule: "IF (severe_headache AND neck_stiffness AND fever) THEN Meningitis [confidence boosted by: sensitivity_to_light, nausea, vomiting, confusion]",
  },
  {
    id: "cardiac_event",
    name: "Cardiac Event",
    category: "Systemic",
    required: ["chest_pain", "difficulty_breathing"],
    supporting: [
      "sweating",
      "nausea",
      "arm_pain",
      "fatigue",
      "rapid_heartbeat",
    ],
    description:
      "Encompasses heart attack, angina, or acute coronary syndrome. Chest pain with breathlessness is the hallmark presentation requiring immediate medical attention.",
    rule: "IF (chest_pain AND difficulty_breathing) THEN Cardiac Event [confidence boosted by: sweating, nausea, arm_pain, fatigue, rapid_heartbeat]",
  },
  {
    id: "dengue",
    name: "Dengue Fever",
    category: "Systemic",
    required: ["fever", "severe_headache", "body_ache"],
    supporting: [
      "rash",
      "eye_pain",
      "fatigue",
      "nausea",
      "vomiting",
    ],
    description:
      "A mosquito-borne viral disease prevalent in tropical regions. Characterized by high fever, severe headache, pain behind eyes, and distinctive rash.",
    rule: "IF (fever AND severe_headache AND body_ache) THEN Dengue Fever [confidence boosted by: rash, eye_pain, fatigue, nausea, vomiting]",
  },
  {
    id: "migraine",
    name: "Migraine",
    category: "Neurological",
    required: ["severe_headache", "sensitivity_to_light"],
    supporting: [
      "nausea",
      "vomiting",
      "visual_disturbance",
      "neck_stiffness",
    ],
    description:
      "A neurological condition causing intense, debilitating headaches often accompanied by nausea and extreme sensitivity to light and sound. Episodes can last hours to days.",
    rule: "IF (severe_headache AND sensitivity_to_light) THEN Migraine [confidence boosted by: nausea, vomiting, visual_disturbance, neck_stiffness]",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// SYMPTOM CATALOGUE
// ─────────────────────────────────────────────────────────────────────────────

export interface Symptom {
  id: string;
  label: string;
  group: SymptomGroup;
}

export type SymptomGroup =
  | "Respiratory"
  | "Systemic"
  | "Digestive"
  | "Neurological";

export const SYMPTOM_GROUPS: SymptomGroup[] = [
  "Respiratory",
  "Systemic",
  "Digestive",
  "Neurological",
];

export const SYMPTOMS: Symptom[] = [
  // Respiratory
  { id: "cough",              label: "Cough",               group: "Respiratory" },
  { id: "sore_throat",        label: "Sore Throat",         group: "Respiratory" },
  { id: "runny_nose",         label: "Runny Nose",          group: "Respiratory" },
  { id: "sneezing",           label: "Sneezing",            group: "Respiratory" },
  { id: "difficulty_breathing", label: "Difficulty Breathing", group: "Respiratory" },
  { id: "rapid_breathing",    label: "Rapid Breathing",     group: "Respiratory" },
  { id: "chest_pain",         label: "Chest Pain",          group: "Respiratory" },

  // Systemic
  { id: "fever",              label: "Fever",               group: "Systemic" },
  { id: "mild_fever",         label: "Mild Fever",          group: "Systemic" },
  { id: "chills",             label: "Chills",              group: "Systemic" },
  { id: "sweating",           label: "Sweating",            group: "Systemic" },
  { id: "fatigue",            label: "Fatigue",             group: "Systemic" },
  { id: "body_ache",          label: "Body Ache",           group: "Systemic" },
  { id: "rash",               label: "Skin Rash",           group: "Systemic" },
  { id: "arm_pain",           label: "Arm / Jaw Pain",      group: "Systemic" },
  { id: "rapid_heartbeat",    label: "Rapid Heartbeat",     group: "Systemic" },

  // Digestive
  { id: "nausea",             label: "Nausea",              group: "Digestive" },
  { id: "vomiting",           label: "Vomiting",            group: "Digestive" },
  { id: "diarrhea",           label: "Diarrhea",            group: "Digestive" },
  { id: "abdominal_pain",     label: "Abdominal Pain",      group: "Digestive" },
  { id: "loss_of_appetite",   label: "Loss of Appetite",    group: "Digestive" },

  // Neurological
  { id: "headache",           label: "Headache",            group: "Neurological" },
  { id: "severe_headache",    label: "Severe Headache",     group: "Neurological" },
  { id: "neck_stiffness",     label: "Neck Stiffness",      group: "Neurological" },
  { id: "sensitivity_to_light", label: "Light Sensitivity", group: "Neurological" },
  { id: "confusion",          label: "Confusion",           group: "Neurological" },
  { id: "eye_pain",           label: "Eye Pain",            group: "Neurological" },
  { id: "visual_disturbance", label: "Visual Disturbance",  group: "Neurological" },
];

// Preset random symptom sets for "Try Random" button
export const RANDOM_PRESETS: string[][] = [
  ["fever", "cough", "body_ache", "fatigue", "chills"],
  ["runny_nose", "sore_throat", "sneezing", "mild_fever"],
  ["nausea", "vomiting", "diarrhea", "abdominal_pain", "fever"],
  ["severe_headache", "neck_stiffness", "fever", "sensitivity_to_light"],
  ["chest_pain", "difficulty_breathing", "sweating", "arm_pain"],
  ["fever", "chills", "sweating", "body_ache", "headache"],
  ["severe_headache", "sensitivity_to_light", "nausea", "visual_disturbance"],
  ["fever", "severe_headache", "body_ache", "rash", "eye_pain"],
];
